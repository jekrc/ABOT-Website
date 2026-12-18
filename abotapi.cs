using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

public class Product
{
    public int Id { get; set; }
    public int? FarmerId { get; set; }
    public string FarmerName { get; set; } = "";
    public string Name { get; set; } = "";
    public string Category { get; set; } = "Others";
    public decimal Price { get; set; }
    public int Qty { get; set; }
    public string Location { get; set; } = "";
    public string Description { get; set; } = "";
    public string Unit { get; set; } = "kg";
    public string UnitLabel { get; set; } = "kilogram";
    public string? ImageUrl { get; set; }
    public string Contact { get; set; } = "";
    public string Avail { get; set; } = "in"; // in | low | out
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class Order
{
    public int Id { get; set; }
    public int? ProductId { get; set; }
    public string ProductName { get; set; } = "";
    public decimal Price { get; set; }
    public int Qty { get; set; }
    public string Unit { get; set; } = "kg";
    public int? BuyerId { get; set; }
    public string BuyerName { get; set; } = "";
    public string Phone { get; set; } = "";
    public string Address { get; set; } = "";
    public string City { get; set; } = "";
    public string Postal { get; set; } = "";
    public string Payment { get; set; } = "Cash on delivery";
    public string Delivery { get; set; } = "standard"; // standard | pickup
    public int? FarmerId { get; set; }
    public string FarmerName { get; set; } = "";
    public string Status { get; set; } = "pending"; // pending|accepted|delivery|completed|declined|cancelled
    public int? Rating { get; set; }
    public string? Comment { get; set; }
    public string? Courier { get; set; }
    public string? Tracking { get; set; }
    public string? Notes { get; set; }
    public string? CancelReason { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class Guide
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Topic { get; set; } = "planting"; // planting | care | buyer
    public string Summary { get; set; } = "";
    public string? Content { get; set; }
    public string? Cover { get; set; }
    public string Status { get; set; } = "draft"; // draft | published
    public int ReadMin { get; set; } = 3;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class Announcement
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Message { get; set; } = "";
    public string? Cover { get; set; }
    public string Audience { get; set; } = "everyone"; // everyone | farmers | buyers
    public DateTime PublishDate { get; set; } = DateTime.Today;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public record ProductDto(string? Name, string? Cat, decimal? Price, int? Qty, string? Loc, string? Desc,
    string? Unit, string? UnitLabel, string? Img, string? Fname, string? Contact, string? Avail, int? FarmerId);
public record NewOrderDto(int Pid, int Qty, string? Bname, string? Phone, string? Address, string? City,
    string? Postal, string? Payment, string? Delivery);
public record OrderUpdateDto(string? Status, string? Reason, string? Courier, string? Tracking, string? Notes);
public record ReviewDto(int Rating, string? Comment);
public record GuideDto(string? Title, string? Topic, string? Summary, string? Cover, string? Status, string? Content);
public record AnnouncementDto(string? Title, string? Message, string? Cover, string? Audience, string? Date);

public static class AbotText
{
    public static string Cut(string? s, int max) { s = (s ?? "").Trim(); return s.Length > max ? s[..max] : s; }
    public static bool Blank(string? s) => string.IsNullOrWhiteSpace(s);
    public static int Minutes(string? text) =>
        Math.Max(1, (int)Math.Ceiling((text ?? "").Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries).Length / 180.0));
}

// ---------------------------------------------------------------- PRODUCTS
[ApiController, Route("api/products")]
public class ProductsController(LoginDb db) : ControllerBase
{
    private int MyId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    private static readonly string[] Categories = ["Vegetables", "Fruits", "Grains", "Root Crops", "Dairy", "Others"];

    private static string LabelFor(string unit) => unit.ToLower() switch
    {
        "kg" => "kilogram",
        "pc" or "piece" => "piece",
        _ => unit
    };

    private static object Dto(Product p, double rating = 0, int reviews = 0) => new
    {
        id = p.Id,
        name = p.Name,
        cat = p.Category,
        price = p.Price,
        qty = p.Qty,
        loc = p.Location,
        desc = p.Description,
        unit = p.Unit,
        unitLabel = p.UnitLabel,
        img = p.ImageUrl ?? "",
        fid = p.FarmerId,
        fname = p.FarmerName,
        contact = p.Contact,
        avail = p.Avail,
        status = p.Avail == "out" ? "sold" : "active",
        rating,
        reviews
    };

    // Public: the homepage and the market read this
    [HttpGet]
    public Task<IActionResult> All() => List(null);

    // Admin panel: admin sees every product, a farmer sees only their own
    [Authorize(Roles = "farmer,admin"), HttpGet("mine")]
    public Task<IActionResult> Mine() => List(User.IsInRole("admin") ? null : MyId);

    private async Task<IActionResult> List(int? farmerId)
    {
        var ratings = await db.Orders.Where(o => o.Rating != null && o.ProductId != null)
            .GroupBy(o => o.ProductId)
            .Select(g => new { Id = g.Key, Avg = g.Average(x => x.Rating!.Value), Count = g.Count() })
            .ToListAsync();
        var map = ratings.ToDictionary(r => r.Id!.Value);
        var q = db.Products.AsQueryable();
        if (farmerId != null) q = q.Where(p => p.FarmerId == farmerId);
        var list = await q.OrderBy(p => p.Id).ToListAsync();
        return Ok(list.Select(p => map.TryGetValue(p.Id, out var r) ? Dto(p, Math.Round(r.Avg, 1), r.Count) : Dto(p)));
    }

    private static string? Validate(ProductDto d, bool isNew)
    {
        if (isNew && AbotText.Blank(d.Name)) return "Enter a product name.";
        if (d.Name != null && AbotText.Blank(d.Name)) return "Enter a product name.";
        if (isNew && (d.Price == null || d.Qty == null)) return "Enter a price and the available quantity.";
        if (d.Price < 0 || d.Qty < 0) return "Price and quantity must be 0 or more.";
        if (d.Img != null && d.Img.Length > 1_200_000) return "The photo is too large. Use a smaller one.";
        return null;
    }

    private async Task<string?> Apply(Product p, ProductDto d, bool admin, bool isNew)
    {
        if (d.Name != null) p.Name = AbotText.Cut(d.Name, 150);
        if (d.Cat != null) p.Category = Categories.Contains(d.Cat) ? d.Cat : "Others";
        if (d.Price != null) p.Price = d.Price.Value;
        if (d.Qty != null) p.Qty = d.Qty.Value;
        if (d.Loc != null) p.Location = AbotText.Cut(d.Loc, 150);
        if (d.Desc != null) p.Description = AbotText.Cut(d.Desc, 1000);
        if (d.Unit != null && !AbotText.Blank(d.Unit))
        {
            p.Unit = AbotText.Cut(d.Unit, 20);
            p.UnitLabel = AbotText.Cut(d.UnitLabel ?? LabelFor(p.Unit), 30);
        }
        if (!AbotText.Blank(d.Img)) p.ImageUrl = d.Img;
        if (d.Contact != null) p.Contact = AbotText.Cut(d.Contact, 50);
        if (d.Avail is "in" or "low" or "out") p.Avail = d.Avail;
        if (p.Qty == 0) p.Avail = "out";

        var me = await db.Users.FindAsync(MyId);
        if (admin)
        {
            if (d.FarmerId != null)
            {
                if (d.FarmerId == 0) p.FarmerId = null;
                else
                {
                    var f = await db.Users.FirstOrDefaultAsync(u => u.Id == d.FarmerId && u.Role == "farmer");
                    if (f == null) return "That farmer account does not exist.";
                    p.FarmerId = f.Id;
                    if (AbotText.Blank(d.Fname)) p.FarmerName = f.Name;
                    if (AbotText.Blank(p.Contact)) p.Contact = f.Phone ?? "";
                }
            }
            if (!AbotText.Blank(d.Fname)) p.FarmerName = AbotText.Cut(d.Fname, 150);
        }
        else
        {
            if (isNew) p.FarmerId = me!.Id;
            if (!AbotText.Blank(d.Fname)) p.FarmerName = AbotText.Cut(d.Fname, 150);
            else if (isNew) p.FarmerName = me!.Name;
            if (isNew && AbotText.Blank(p.Contact)) p.Contact = me!.Phone ?? "";
        }
        return null;
    }

    [Authorize(Roles = "farmer,admin"), HttpPost]
    public async Task<IActionResult> Create(ProductDto d)
    {
        var err = Validate(d, true);
        if (err != null) return BadRequest(new { message = err });
        var p = new Product { CreatedAt = DateTime.UtcNow };
        err = await Apply(p, d, User.IsInRole("admin"), true);
        if (err != null) return BadRequest(new { message = err });
        db.Products.Add(p);
        await db.SaveChangesAsync();
        return Ok(Dto(p));
    }

    [Authorize(Roles = "farmer,admin"), HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ProductDto d)
    {
        var p = await db.Products.FindAsync(id);
        if (p == null) return NotFound(new { message = "Product not found." });
        var admin = User.IsInRole("admin");
        if (!admin && p.FarmerId != MyId) return Forbid();
        var err = Validate(d, false);
        if (err != null) return BadRequest(new { message = err });
        err = await Apply(p, d, admin, false);
        if (err != null) return BadRequest(new { message = err });
        await db.SaveChangesAsync();
        return Ok(Dto(p));
    }

    [Authorize(Roles = "farmer,admin"), HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var p = await db.Products.FindAsync(id);
        if (p == null) return NotFound(new { message = "Product not found." });
        if (!User.IsInRole("admin") && p.FarmerId != MyId) return Forbid();
        db.Products.Remove(p); // past orders keep their snapshot (ProductId becomes NULL)
        await db.SaveChangesAsync();
        return Ok();
    }
}

// ------------------------------------------------------------------ ORDERS
[ApiController, Route("api/orders"), Authorize]
public class OrdersController(LoginDb db) : ControllerBase
{
    private int MyId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    private static readonly string[] AllStatuses = ["pending", "accepted", "delivery", "completed", "declined", "cancelled"];
    private static bool Reserves(string s) => s is "accepted" or "delivery" or "completed"; // stock is deducted

    private static object Dto(Order o, bool admin) => new
    {
        id = o.Id,
        pid = o.ProductId,
        pname = o.ProductName,
        price = o.Price,
        qty = o.Qty,
        unit = o.Unit,
        bid = o.BuyerId,
        bname = o.BuyerName,
        phone = o.Phone,
        address = o.Address,
        city = o.City,
        postal = o.Postal,
        payment = o.Payment,
        delivery = o.Delivery,
        date = o.CreatedAt.ToLocalTime().ToString("yyyy-MM-dd"),
        status = o.Status,
        rating = o.Rating,
        comment = o.Comment,
        fid = o.FarmerId,
        fname = o.FarmerName,
        courier = o.Courier,
        tracking = o.Tracking,
        notes = admin ? o.Notes : null,
        cancelReason = o.CancelReason
    };

    private static bool FarmerMay(string current, string next) =>
        (current == "pending" && next is "accepted" or "declined") ||
        (current == "accepted" && next is "delivery" or "completed" or "cancelled") ||
        (current == "delivery" && next is "completed" or "cancelled");

    // admin = every order, farmer = orders for their products, buyer = their own orders
    [HttpGet]
    public async Task<IActionResult> Mine()
    {
        var admin = User.IsInRole("admin");
        var q = db.Orders.AsQueryable();
        if (!admin)
            q = User.IsInRole("farmer") ? q.Where(o => o.FarmerId == MyId) : q.Where(o => o.BuyerId == MyId);
        return Ok((await q.OrderBy(o => o.Id).ToListAsync()).Select(o => Dto(o, admin)));
    }

    [Authorize(Roles = "buyer"), HttpPost]
    public async Task<IActionResult> Create(NewOrderDto d)
    {
        var p = await db.Products.FindAsync(d.Pid);
        if (p == null || p.Avail == "out" || p.Qty < 1)
            return BadRequest(new { message = "This product is no longer available." });
        if (d.Qty < 1 || d.Qty > p.Qty)
            return BadRequest(new { message = $"Enter a quantity from 1 to {p.Qty} {p.Unit}." });
        if (AbotText.Blank(d.Bname) || AbotText.Blank(d.Phone))
            return BadRequest(new { message = "Enter your name and a valid contact number." });
        if (AbotText.Blank(d.Address) || AbotText.Blank(d.City))
            return BadRequest(new { message = "Enter your street address and city or province." });

        var o = new Order
        {
            ProductId = p.Id,
            ProductName = p.Name,
            Price = p.Price,
            Qty = d.Qty,
            Unit = p.Unit,
            BuyerId = MyId,
            BuyerName = AbotText.Cut(d.Bname, 150),
            Phone = AbotText.Cut(d.Phone, 30),
            Address = AbotText.Cut(d.Address, 300),
            City = AbotText.Cut(d.City, 120),
            Postal = AbotText.Cut(d.Postal, 20),
            Payment = d.Payment == "Bank transfer" ? "Bank transfer" : "Cash on delivery",
            Delivery = d.Delivery == "pickup" ? "pickup" : "standard",
            FarmerId = p.FarmerId,
            FarmerName = p.FarmerName,
            Status = "pending",
            CreatedAt = DateTime.UtcNow
        };
        db.Orders.Add(o);
        await db.SaveChangesAsync();
        return Ok(Dto(o, false));
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> Update(int id, OrderUpdateDto d)
    {
        var o = await db.Orders.FindAsync(id);
        if (o == null) return NotFound(new { message = "Order not found." });
        var admin = User.IsInRole("admin");
        var isFarmer = User.IsInRole("farmer") && o.FarmerId == MyId;
        var isBuyer = User.IsInRole("buyer") && o.BuyerId == MyId;
        if (!admin && !isFarmer && !isBuyer) return Forbid();

        var to = d.Status ?? o.Status;
        if (!AllStatuses.Contains(to)) return BadRequest(new { message = "Unknown status." });

        if (to != o.Status)
        {
            var allowed = admin || (isFarmer && FarmerMay(o.Status, to)) ||
                          (isBuyer && o.Status == "pending" && to == "cancelled");
            if (!allowed) return BadRequest(new { message = "That status change is not allowed." });

            var p = o.ProductId == null ? null : await db.Products.FindAsync(o.ProductId);
            if (p != null)
            {
                if (!Reserves(o.Status) && Reserves(to))
                {
                    if (p.Qty < o.Qty) return BadRequest(new { message = "Not enough stock to accept this order." });
                    p.Qty -= o.Qty;
                    if (p.Qty == 0) p.Avail = "out";
                }
                else if (Reserves(o.Status) && !Reserves(to))
                {
                    p.Qty += o.Qty;
                    if (p.Avail == "out") p.Avail = "in";
                }
            }
            o.Status = to;
            if (to is "cancelled" or "declined") o.CancelReason = AbotText.Cut(d.Reason, 120);
        }
        if (admin || isFarmer)
        {
            if (d.Courier != null) o.Courier = AbotText.Cut(d.Courier, 60);
            if (d.Tracking != null) o.Tracking = AbotText.Cut(d.Tracking, 40);
        }
        if (admin && d.Notes != null) o.Notes = AbotText.Cut(d.Notes, 300);

        await db.SaveChangesAsync();
        return Ok(Dto(o, admin));
    }

    [Authorize(Roles = "buyer"), HttpPost("{id}/review")]
    public async Task<IActionResult> Review(int id, ReviewDto d)
    {
        var o = await db.Orders.FindAsync(id);
        if (o == null || o.BuyerId != MyId || o.Status != "completed")
            return BadRequest(new { message = "Reviews are only available for your completed orders." });
        if (d.Rating < 1 || d.Rating > 5) return BadRequest(new { message = "Choose a rating from 1 to 5." });
        o.Rating = d.Rating;
        o.Comment = AbotText.Cut(d.Comment, 500);
        await db.SaveChangesAsync();
        return Ok(Dto(o, false));
    }
}

// ------------------------------------------------------- GUIDES (FARMING TIPS)
[ApiController, Route("api/guides")]
public class GuidesController(LoginDb db) : ControllerBase
{
    private static object Dto(Guide g) => new
    {
        id = g.Id,
        title = g.Title,
        topic = g.Topic,
        summary = g.Summary,
        cover = g.Cover ?? "",
        status = g.Status,
        readMin = g.ReadMin,
        content = g.Content ?? "",
        date = g.UpdatedAt.ToLocalTime().ToString("yyyy-MM-dd")
    };

    [HttpGet] // public: only published guides
    public async Task<IActionResult> Published() =>
        Ok((await db.Guides.Where(g => g.Status == "published").OrderBy(g => g.Id).ToListAsync()).Select(Dto));

    [Authorize(Roles = "farmer,admin"), HttpGet("all")] // admin: drafts too
    public async Task<IActionResult> All() =>
        Ok((await db.Guides.OrderByDescending(g => g.UpdatedAt).ToListAsync()).Select(Dto));

    private static string? Apply(Guide g, GuideDto d)
    {
        if (AbotText.Blank(d.Title)) return "Add a title.";
        var status = d.Status == "published" ? "published" : "draft";
        if (status == "published" && AbotText.Blank(d.Summary)) return "Add a title and a summary before publishing.";
        if (d.Cover != null && d.Cover.Length > 1_200_000) return "The cover image is too large.";
        g.Title = AbotText.Cut(d.Title, 90);
        g.Topic = d.Topic is "planting" or "care" or "buyer" ? d.Topic : "planting";
        g.Summary = AbotText.Cut(d.Summary, 400);
        g.Content = AbotText.Cut(d.Content, 20000);
        if (!AbotText.Blank(d.Cover)) g.Cover = d.Cover;
        g.Status = status;
        g.ReadMin = AbotText.Minutes(AbotText.Blank(g.Content) ? g.Summary : g.Content);
        g.UpdatedAt = DateTime.UtcNow;
        return null;
    }

    [Authorize(Roles = "farmer,admin"), HttpPost]
    public async Task<IActionResult> Create(GuideDto d)
    {
        var g = new Guide { CreatedAt = DateTime.UtcNow };
        var err = Apply(g, d);
        if (err != null) return BadRequest(new { message = err });
        db.Guides.Add(g);
        await db.SaveChangesAsync();
        return Ok(Dto(g));
    }

    [Authorize(Roles = "farmer,admin"), HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, GuideDto d)
    {
        var g = await db.Guides.FindAsync(id);
        if (g == null) return NotFound(new { message = "Guide not found." });
        var err = Apply(g, d);
        if (err != null) return BadRequest(new { message = err });
        await db.SaveChangesAsync();
        return Ok(Dto(g));
    }

    [Authorize(Roles = "farmer,admin"), HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var g = await db.Guides.FindAsync(id);
        if (g == null) return NotFound(new { message = "Guide not found." });
        db.Guides.Remove(g);
        await db.SaveChangesAsync();
        return Ok();
    }
}

// -------------------------------------------------------------- ANNOUNCEMENTS
[ApiController, Route("api/announcements")]
public class AnnouncementsController(LoginDb db) : ControllerBase
{
    private static object Dto(Announcement a) => new
    {
        id = a.Id,
        title = a.Title,
        message = a.Message,
        cover = a.Cover ?? "",
        audience = a.Audience,
        date = a.PublishDate.ToString("yyyy-MM-dd")
    };

    // public: what this visitor is allowed to see (guest = everyone only)
    [HttpGet]
    public async Task<IActionResult> Visible()
    {
        var isAdmin = User.IsInRole("admin");
        var isFarmer = User.IsInRole("farmer");
        var isBuyer = User.IsInRole("buyer");
        var today = DateTime.Today;
        var list = await db.Announcements
            .Where(a => a.PublishDate <= today &&
                (a.Audience == "everyone" || isAdmin || (isFarmer && a.Audience == "farmers") || (isBuyer && a.Audience == "buyers")))
            .OrderByDescending(a => a.PublishDate).ThenByDescending(a => a.Id).ToListAsync();
        return Ok(list.Select(Dto));
    }

    [Authorize(Roles = "farmer,admin"), HttpGet("all")]
    public async Task<IActionResult> All() =>
        Ok((await db.Announcements.OrderByDescending(a => a.PublishDate).ThenByDescending(a => a.Id).ToListAsync()).Select(Dto));

    private static string? Apply(Announcement a, AnnouncementDto d)
    {
        if (AbotText.Blank(d.Title)) return "Enter a title for the announcement.";
        if (AbotText.Blank(d.Message)) return "Write the details of the announcement.";
        if (!DateTime.TryParse(d.Date, out var date)) return "Choose a publish date.";
        if (d.Cover != null && d.Cover.Length > 1_200_000) return "The cover image is too large.";
        a.Title = AbotText.Cut(d.Title, 80);
        a.Message = AbotText.Cut(d.Message, 400);
        a.Audience = d.Audience is "farmers" or "buyers" ? d.Audience : "everyone";
        a.PublishDate = date.Date;
        if (!AbotText.Blank(d.Cover)) a.Cover = d.Cover;
        return null;
    }

    [Authorize(Roles = "farmer,admin"), HttpPost]
    public async Task<IActionResult> Create(AnnouncementDto d)
    {
        var a = new Announcement { CreatedAt = DateTime.UtcNow };
        var err = Apply(a, d);
        if (err != null) return BadRequest(new { message = err });
        db.Announcements.Add(a);
        await db.SaveChangesAsync();
        return Ok(Dto(a));
    }

    [Authorize(Roles = "farmer,admin"), HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, AnnouncementDto d)
    {
        var a = await db.Announcements.FindAsync(id);
        if (a == null) return NotFound(new { message = "Announcement not found." });
        var err = Apply(a, d);
        if (err != null) return BadRequest(new { message = err });
        await db.SaveChangesAsync();
        return Ok(Dto(a));
    }

    [Authorize(Roles = "farmer,admin"), HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var a = await db.Announcements.FindAsync(id);
        if (a == null) return NotFound(new { message = "Announcement not found." });
        db.Announcements.Remove(a);
        await db.SaveChangesAsync();
        return Ok();
    }
}

// ------------------------------------------------------------ STARTER DATA
// Runs once, only for tables that are still empty.
public static class AbotSeed
{
    // One shared farmer account owns all the starter products, so they show in the admin panel
    private const string StarterUser = "farmer";
    private const string StarterPhone = "09170000001";
    private static readonly (string User, string Phone)[] OldStarterAccounts =
    [
        ("juan", "09170000001"), ("maria", "09170000002"), ("pedro", "09170000003"), ("ana", "09170000004"),
        ("jose", "09170000005"), ("lina", "09170000006"), ("ramon", "09170000007"),
    ];

    public static void LinkFarmers(LoginDb db)
    {
        var u = db.Users.FirstOrDefault(x => x.Username == StarterUser);
        if (u == null)
        {
            u = new User { Name = "Farmer", Username = StarterUser, Phone = StarterPhone, Role = "farmer", Status = "active" };
            u.PasswordHash = new PasswordHasher<User>().HashPassword(u, "farmer123");
            db.Users.Add(u);
            db.SaveChanges();
        }
        if (u.Role != "farmer") return;
        if (u.Name == "ABOT Farmer") { u.Name = "Farmer"; db.SaveChanges(); }

        // Move products/orders from the 7 accounts of the earlier version, then remove those accounts
        var oldIds = new List<int>();
        foreach (var (user, phone) in OldStarterAccounts)
        {
            var old = db.Users.FirstOrDefault(x => x.Username == user && x.Role == "farmer" && x.Phone == phone);
            if (old != null && old.Id != u.Id) oldIds.Add(old.Id);
        }
        foreach (var p in db.Products.Where(p => p.FarmerId == null || oldIds.Contains(p.FarmerId.Value)).ToList())
        {
            p.FarmerId = u.Id;
            if (string.IsNullOrWhiteSpace(p.Contact) || p.Contact.StartsWith("09XX") || p.Contact.StartsWith("0917000000"))
                p.Contact = u.Phone ?? "";
        }
        foreach (var o in db.Orders.Where(o => o.FarmerId != null && oldIds.Contains(o.FarmerId.Value)).ToList())
            o.FarmerId = u.Id;
        db.SaveChanges();
        if (oldIds.Count > 0)
        {
            db.Users.RemoveRange(db.Users.Where(x => oldIds.Contains(x.Id)));
            db.SaveChanges();
        }
    }

    public static void Run(LoginDb db)
    {
        if (!db.Products.Any())
        {
            (string n, string c, int p, int q, string l, string d, string u, string img, string farmer)[] items =
            [
                ("Fresh Tomatoes", "Vegetables", 35, 120, "Batangas", "Freshly harvested local tomatoes, great for cooking and available in bulk.", "kg", "product-tomatoes.png", "Juan Dela Cruz"),
                ("Carabao Mangoes", "Fruits", 75, 90, "Guimaras", "Sweet, golden Guimaras carabao mangoes harvested at peak ripeness.", "kg", "product-mangoes.png", "Maria Santos"),
                ("Premium Rice", "Grains", 1200, 40, "Nueva Ecija", "Locally grown rice from Filipino farms at fair prices.", "sack", "product-rice.png", "Pedro Reyes"),
                ("Sweet Potatoes", "Root Crops", 45, 100, "Benguet", "Naturally sweet highland kamote freshly dug from Benguet farms.", "kg", "product-sweet-potatoes.png", "Ana Garcia"),
                ("Cow Milk", "Dairy", 75, 60, "Laguna", "Fresh farmstead cow milk bottled daily in Laguna.", "bottle", "product-cow-milk.png", "Jose Ramos"),
                ("Red Onions", "Others", 60, 80, "Ilocos Norte", "Crisp, aromatic red onions freshly cured and ready for delivery.", "kg", "product-red-onions.png", "Lina Cruz"),
                ("Eggplant", "Vegetables", 35, 80, "Pangasinan", "Firm, glossy eggplant picked fresh from the field.", "kg", "product-eggplant.png", "Ramon Villanueva"),
                ("Papaya", "Fruits", 55, 75, "Laguna", "Sweet, ripe papaya harvested fresh from local farms.", "kg", "product-papaya.png", "Juan Dela Cruz"),
            ];
            var farmerAccount = db.Users.FirstOrDefault(u => u.Username == "juan" && u.Role == "farmer");
            foreach (var i in items)
                db.Products.Add(new Product
                {
                    Name = i.n,
                    Category = i.c,
                    Price = i.p,
                    Qty = i.q,
                    Location = i.l,
                    Description = i.d,
                    Unit = i.u,
                    UnitLabel = i.u == "kg" ? "kilogram" : i.u,
                    ImageUrl = "/assets/images/" + i.img,
                    FarmerName = i.farmer,
                    FarmerId = i.farmer == "Juan Dela Cruz" ? farmerAccount?.Id : null,
                    Contact = "09XX XXX 0001",
                    Avail = "in"
                });
            db.SaveChanges();
        }

        if (!db.Guides.Any())
        {
            db.Guides.AddRange(
                new Guide
                {
                    Title = "A Beginner's Guide to Starting Your Own Farm",
                    Topic = "planting",
                    Status = "published",
                    ReadMin = 3,
                    Cover = "/assets/images/tip-planting.png",
                    Summary = "Starting your own farm doesn't have to be complicated. Learn the basics of choosing suitable crops, preparing your soil, selecting quality seeds, and caring for your plants to build a healthy and productive farm.",
                    Content = """
                        Starting your own farm can be a rewarding experience, whether you have a small backyard or a larger piece of land. With proper planning and basic farming knowledge, you can grow healthy crops and work toward a productive harvest.

                        ## Getting Started with Your Farm

                        The first step is finding a suitable area for planting. Choose a location with enough sunlight, good drainage, and access to water. Once you have your space, prepare the soil by removing weeds, stones, and other unwanted materials. Loosen the soil and mix in compost or organic fertilizer to improve its quality and provide essential nutrients.

                        Next, choose crops that grow well in your local climate and soil conditions. For beginners, vegetables such as pechay, eggplant, and tomatoes are good options. Use quality seeds from reliable sources to give your plants a healthy start.

                        ## Caring for Your Crops

                        Proper care is important for healthy plant growth. Water your crops regularly, keeping the soil moist but not overly wet. Follow the recommended spacing for each plant to give them enough room to grow.

                        Check your crops regularly for weeds, pests, and signs of disease. Remove unwanted weeds and use proper pest management practices to protect your plants. Consistent care helps maintain healthy growth and improves the quality of your harvest.

                        ## Enjoying Your First Harvest

                        Harvest your crops when they reach the right size and maturity. Handle them carefully to maintain their freshness and quality. You can enjoy your produce at home, share it with others, or sell it to interested buyers.

                        Starting a farm takes patience, effort, and continuous learning. Begin with a small planting area, gain experience, and improve your farming practices along the way.

                        >> Start your farming journey with ABOT and bring your fresh harvest closer to the community!
                        """
                },
                new Guide
                {
                    Title = "How to Keep Your Crops Healthy",
                    Topic = "care",
                    Status = "published",
                    ReadMin = 2,
                    Cover = "/assets/images/tip-crop-care.png",
                    Summary = "Keeping your crops healthy requires proper care, attention, and the right farming practices. From regular watering and providing essential nutrients to preventing pests and diseases, small efforts can make a big difference in crop growth.",
                    Content = """
                        Keeping your crops healthy requires proper care, attention, and the right farming practices. From regular watering and providing essential nutrients to preventing pests and diseases, small efforts can make a big difference in crop growth.

                        ## Providing Proper Care and Nutrients

                        Water is essential for plant growth, but too much or too little can affect your crops. Water your plants regularly based on their needs and the weather conditions. Early morning is often a good time to water because it allows plants to absorb moisture before the heat of the day.

                        Healthy soil also plays an important role in crop development. Add compost or suitable fertilizers to provide essential nutrients. Make sure to remove weeds regularly so they do not compete with your crops for water and nutrients.

                        ## Protecting Your Crops from Pests and Diseases

                        Pests and diseases can damage plants and affect the quality of your harvest. Check your crops regularly for unusual spots, damaged leaves, or signs of insects. Early detection makes it easier to address problems before they spread.

                        Whenever possible, use natural pest prevention methods, such as removing affected leaves and keeping your planting area clean. Proper spacing between plants also allows better airflow and helps reduce the risk of certain plant diseases.

                        ## Maintaining Healthy Plant Growth

                        Taking care of your crops should be a regular activity. Observe their growth, remove unwanted weeds, and make sure they receive enough sunlight and water. Adjust your care routine depending on the type of crop and its growing conditions.

                        Remember that healthy crops start with consistent care and good farming practices. By giving your plants the attention they need, you can improve their growth, protect them from common problems, and enjoy a better harvest.

                        >> A healthy crop begins with proper care!
                        """
                },
                new Guide
                {
                    Title = "From Farm to Home: A Buyer's Guide",
                    Topic = "buyer",
                    Status = "published",
                    ReadMin = 3,
                    Cover = "/assets/images/tip-buyer-guide.png",
                    Summary = "Discover how fresh produce makes its way from local farms to your table. Learn the benefits of buying directly from farmers, choosing quality crops, and supporting local agriculture with every purchase.",
                    Content = """
                        Discover how fresh produce makes its way from local farms to your table. Learn the benefits of buying directly from farmers, choosing quality crops, and supporting local agriculture with every purchase.

                        ## Buying Directly from Local Farmers

                        Buying directly from farmers allows you to access freshly harvested produce while supporting the people who grow your food. It also gives you the opportunity to learn more about where your crops come from and how they are grown.

                        Through ABOT, buyers can explore different products, compare prices, and connect with local farmers without relying on multiple middlemen. This makes finding fresh and locally grown produce more convenient.

                        ## Choosing Fresh and Quality Crops

                        Before purchasing, take time to check the quality of the produce. Look for fruits and vegetables with fresh colors, firm textures, and no visible signs of spoilage or damage.

                        It is also important to check the product details, including its price, quantity, and available unit of measurement. Comparing different listings can help you find crops that suit your needs and budget.

                        ## Bringing Fresh Produce to Your Home

                        Once you have chosen your crops, review your order details and select your preferred delivery option. Make sure your shipping information is complete so your order can reach you properly.

                        When your produce arrives, store it according to its type to maintain its freshness and quality. Some crops may need refrigeration, while others are best kept in a cool, dry place.

                        Buying local is more than just getting fresh produce. It is also a way to support farmers, strengthen local communities, and appreciate the hard work behind every harvest.

                        >> Choose fresh. Support local. Bring the goodness of the farm to your home!
                        """
                });
            db.SaveChanges();
        }

        if (!db.Announcements.Any())
        {
            db.Announcements.AddRange(
                new Announcement
                {
                    Title = "System Maintenance",
                    Audience = "everyone",
                    PublishDate = new DateTime(2026, 12, 10),
                    Message = "ABOT will undergo scheduled maintenance to improve platform performance. Some features may be temporarily unavailable."
                },
                new Announcement
                {
                    Title = "Welcome, New Farmers!",
                    Audience = "everyone",
                    PublishDate = new DateTime(2026, 12, 8),
                    Message = "New farmers have joined ABOT, bringing more local growers and products to the marketplace."
                },
                new Announcement
                {
                    Title = "A Reminder for Buyers",
                    Audience = "buyers",
                    PublishDate = new DateTime(2026, 12, 5),
                    Message = "Always review product details, quantities, and prices before placing your orders."
                });
            db.SaveChanges();
        }
    }
}