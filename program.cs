using System.Net;
using System.Net.Mail;
using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
var config = builder.Configuration;
bool Has(string key) => !string.IsNullOrWhiteSpace(config[key]);

builder.Services.AddControllers();
var connectionString = config.GetConnectionString("LoginDb")
    ?? throw new InvalidOperationException("Missing ConnectionStrings:LoginDb in appsettings.json.");
builder.Services.AddDbContext<LoginDb>(o => o.UseSqlServer(connectionString));

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(o =>
    {
        // SameAsRequest: the cookie also works when you open the site over plain http://localhost
        o.Cookie.SecurePolicy = CookieSecurePolicy.SameAsRequest;
        o.Cookie.HttpOnly = true;
        o.Cookie.SameSite = SameSiteMode.Lax;
        o.Events.OnRedirectToLogin = c => { c.Response.StatusCode = 401; return Task.CompletedTask; };
        o.Events.OnRedirectToAccessDenied = c => { c.Response.StatusCode = 403; return Task.CompletedTask; };
        o.Events.OnValidatePrincipal = async c =>
        {
            var db = c.HttpContext.RequestServices.GetRequiredService<LoginDb>();
            if (!int.TryParse(c.Principal?.FindFirstValue(ClaimTypes.NameIdentifier), out var id)
                || !await db.Users.AnyAsync(u => u.Id == id && u.Status == "active"))
                c.RejectPrincipal();
        };
    });

var app = builder.Build();

// Demo accounts, created once
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<LoginDb>();
    try
    {
        if (!db.Database.CanConnect())
            app.Logger.LogError("Cannot connect to SQL Server. Check ConnectionStrings:LoginDb and that login-database.sql was run.");
        else
        {
            if (app.Environment.IsDevelopment() && !db.Users.Any())
            {
                foreach (var (username, pass, role) in new[] { ("juan", "farm123", "farmer"), ("ben", "buy123", "buyer"), ("admin", "admin123", "admin") })
                {
                    var u = new User { Name = username, Username = username, Role = role, Status = "active" };
                    u.PasswordHash = new PasswordHasher<User>().HashPassword(u, pass);
                    db.Users.Add(u);
                }
                db.SaveChanges();
            }

            // Default admin account (any environment): username "admin", password from Admin:Password, else "admin123"
            if (!db.Users.Any(u => u.Role == "admin"))
            {
                var admin = new User { Name = "Administrator", Username = "admin", Role = "admin", Status = "active" };
                admin.PasswordHash = new PasswordHasher<User>().HashPassword(admin, config["Admin:Password"] ?? "admin123");
                db.Users.Add(admin);
                db.SaveChanges();
                app.Logger.LogInformation("Default admin account created (username: admin).");
            }

            // Starter products, farming tips and announcements (only fills EMPTY tables)
            AbotSeed.Run(db);
        }
    }
    catch (Exception ex)
    {
        app.Logger.LogError(ex, "Database check failed. Did you run login-database.sql in SSMS?");
    }
}

// Any server error comes back as JSON { message }, so the login page can show the real reason
app.UseExceptionHandler(a => a.Run(async ctx =>
{
    var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;
    app.Logger.LogError(ex, "Unhandled error on {Path}", ctx.Request.Path);
    ctx.Response.StatusCode = 500;
    await ctx.Response.WriteAsJsonAsync(new
    {
        message = app.Environment.IsDevelopment()
            ? "Server error: " + ex?.GetBaseException().Message
            : "Something went wrong on the server. Please try again."
    });
}));

app.UseHttpsRedirection();
// Admin pages (admin-*.html) can only be opened by a logged-in admin
app.Use(async (ctx, next) =>
{
    var path = ctx.Request.Path.Value ?? "";
    var file = path[(path.LastIndexOf('/') + 1)..];
    if (file.StartsWith("admin-", StringComparison.OrdinalIgnoreCase) &&
        file.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
    {
        var auth = await ctx.AuthenticateAsync();
        if (!auth.Succeeded || !auth.Principal!.IsInRole("admin"))
        {
            ctx.Response.Redirect("/#login");
            return;
        }
        ctx.Response.Headers.CacheControl = "no-store";
    }
    await next();
});

app.UseDefaultFiles();
app.UseStaticFiles();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();

public record ForgotDto(string Email);
public record ResetDto(string Token, string Next);

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Username { get; set; } = "";
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? PasswordHash { get; set; }
    public string Role { get; set; } = "buyer";
    public string Status { get; set; } = "pending";
    public object Public() => new { Id, Name, user = Username, Email, Phone, Role, Status };
}

public class LoginDb(DbContextOptions<LoginDb> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<Guide> Guides => Set<Guide>();
    public DbSet<Announcement> Announcements => Set<Announcement>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Product>().Property(p => p.Price).HasPrecision(10, 2);
        b.Entity<Order>().Property(o => o.Price).HasPrecision(10, 2);
        b.Entity<Announcement>().Property(a => a.PublishDate).HasColumnType("date");
    }
}

public record LoginDto(string User, string Pass);
public record SignupDto(string Name, string Phone, string User, string? Email, string Pass, string Role);
public record ProfileDto(string Name, string Phone, string Email);
public record PasswordDto(string Current, string Next);
public record StatusDto(string Status);

[ApiController, Route("api/auth")]
public class AuthController(LoginDb db,
    IDataProtectionProvider protection, IConfiguration config) : ControllerBase
{
    private readonly PasswordHasher<User> hasher = new();
    private int MyId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    private Task SignIn(User u) => HttpContext.SignInAsync(new ClaimsPrincipal(new ClaimsIdentity(
        [new(ClaimTypes.NameIdentifier, u.Id.ToString()), new(ClaimTypes.Role, u.Role)],
        CookieAuthenticationDefaults.AuthenticationScheme)));

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto d)
    {
        var ident = (d.User ?? "").Trim();
        if (ident.Length == 0 || string.IsNullOrEmpty(d.Pass))
            return BadRequest(new { message = "Enter your email/username and password." });
        var matches = await db.Users.Where(u => u.Username == ident || u.Email == ident).ToListAsync();
        var user = matches.FirstOrDefault(u => u.PasswordHash != null &&
            hasher.VerifyHashedPassword(u, u.PasswordHash, d.Pass) != PasswordVerificationResult.Failed);
        if (user == null) return BadRequest(new { message = "Incorrect email/username or password." });
        if (user.Status != "active")
            return BadRequest(new { message = user.Status == "pending" ? "Your account is waiting for admin approval." : "This account is suspended." });
        await SignIn(user);
        return Ok(user.Public());
    }

    [HttpPost("signup")]
    public async Task<IActionResult> Signup(SignupDto d)
    {
        if (d.Role is not ("buyer" or "farmer")) return BadRequest(new { message = "Choose buyer or farmer." });
        if (string.IsNullOrWhiteSpace(d.User) || string.IsNullOrWhiteSpace(d.Name))
            return BadRequest(new { message = "Enter your full name and a username." });
        if ((d.Pass ?? "").Length < 6) return BadRequest(new { message = "Use a password with at least 6 characters." });
        var name = d.User.Trim();
        if (await db.Users.AnyAsync(u => u.Username == name))
            return BadRequest(new { message = "That username is already taken." });
        var mail = string.IsNullOrWhiteSpace(d.Email) ? null : d.Email.Trim();
        if (mail != null && await db.Users.AnyAsync(u => u.Email == mail))
            return BadRequest(new { message = "That email is already registered." });
        var user = new User { Name = d.Name.Trim(), Username = name, Phone = d.Phone?.Trim(), Email = mail, Role = d.Role, Status = "active" };
        user.PasswordHash = hasher.HashPassword(user, d.Pass!);
        db.Users.Add(user);
        try { await db.SaveChangesAsync(); }
        catch (DbUpdateException) { return BadRequest(new { message = "That username or email is already registered." }); }
        return Ok();
    }

    [Authorize, HttpGet("me")]
    public async Task<IActionResult> Me() => Ok((await db.Users.FindAsync(MyId))!.Public());

    [Authorize, HttpPut("me")]
    public async Task<IActionResult> Profile(ProfileDto d)
    {
        var u = (await db.Users.FindAsync(MyId))!;
        var newMail = string.IsNullOrWhiteSpace(d.Email) ? null : d.Email.Trim();
        if (newMail != null && await db.Users.AnyAsync(x => x.Email == newMail && x.Id != u.Id))
            return BadRequest(new { message = "That email is already registered." });
        (u.Name, u.Phone, u.Email) = (d.Name, d.Phone, newMail);
        await db.SaveChangesAsync();
        return Ok();
    }

    [Authorize, HttpPost("password")]
    public async Task<IActionResult> Password(PasswordDto d)
    {
        var u = (await db.Users.FindAsync(MyId))!;
        if (u.PasswordHash == null || hasher.VerifyHashedPassword(u, u.PasswordHash, d.Current) == PasswordVerificationResult.Failed)
            return BadRequest(new { message = "The current password is incorrect." });
        if (d.Next.Length < 8) return BadRequest(new { message = "New password must be at least 8 characters." });
        u.PasswordHash = hasher.HashPassword(u, d.Next);
        await db.SaveChangesAsync();
        return Ok();
    }

    private ITimeLimitedDataProtector Tokens => protection.CreateProtector("password-reset").ToTimeLimitedDataProtector();

    [HttpPost("forgot")]
    public async Task<IActionResult> Forgot(ForgotDto d)
    {
        if (string.IsNullOrWhiteSpace(config["Smtp:Password"]))
            return BadRequest(new { message = "Email sending is not set up yet." });
        var email = d.Email.Trim();
        using var smtp = new SmtpClient("smtp.gmail.com", 587)
        {
            EnableSsl = true,
            Credentials = new NetworkCredential(config["Smtp:User"], config["Smtp:Password"])
        };
        foreach (var u in await db.Users.Where(u => u.Email == email).ToListAsync())
        {
            // The old hash is inside the token, so each link works only once
            var token = Tokens.Protect($"{u.Id}|{u.PasswordHash}", TimeSpan.FromMinutes(30));
            var link = $"{config["App:BaseUrl"]}/?reset={Uri.EscapeDataString(token)}#reset";
            await smtp.SendMailAsync(config["Smtp:User"]!, email, "Reset your ABOT password",
                $"Username: {u.Username}\nOpen this link within 30 minutes:\n{link}");
        }
        return Ok(new { });
    }

    [HttpPost("reset")]
    public async Task<IActionResult> Reset(ResetDto d)
    {
        var expired = new { message = "This reset link is invalid or has expired." };
        string[] parts;
        try { parts = Tokens.Unprotect(d.Token).Split('|', 2); }
        catch (System.Security.Cryptography.CryptographicException) { return BadRequest(expired); }
        var u = await db.Users.FindAsync(int.Parse(parts[0]));
        if (u == null || (u.PasswordHash ?? "") != parts[1]) return BadRequest(expired);
        if (d.Next.Length < 8) return BadRequest(new { message = "Use at least 8 characters." });
        u.PasswordHash = hasher.HashPassword(u, d.Next);
        await db.SaveChangesAsync();
        return Ok(new { });
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout() { await HttpContext.SignOutAsync(); return Ok(); }

}

[ApiController, Route("api/users"), Authorize(Roles = "admin")]
public class UsersController(LoginDb db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> All() => Ok((await db.Users.ToListAsync()).Select(u => u.Public()));

    [HttpPut("{id}/status")]
    public async Task<IActionResult> Status(int id, StatusDto d)
    {
        var u = await db.Users.FindAsync(id);
        if (u == null || u.Role == "admin" || d.Status is not ("active" or "suspended")) return BadRequest();
        u.Status = d.Status;
        await db.SaveChangesAsync();
        return Ok();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var u = await db.Users.FindAsync(id);
        if (u == null || u.Role == "admin") return BadRequest();
        db.Products.RemoveRange(db.Products.Where(p => p.FarmerId == id)); // their listings go with the account
        db.Users.Remove(u);
        await db.SaveChangesAsync();
        return Ok();
    }
}