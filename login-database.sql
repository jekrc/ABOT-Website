-- Run in SSMS (F5). Safe to run again: every table is created only if it is missing.
IF DB_ID('login.db') IS NULL
    CREATE DATABASE [login.db];


GO
USE [login.db];


GO
IF OBJECT_ID('dbo.Users') IS NULL
    BEGIN
        CREATE TABLE dbo.Users (
            Id           INT            IDENTITY PRIMARY KEY,
            Name         NVARCHAR (150) NOT NULL,
            Username     NVARCHAR (100) NOT NULL UNIQUE,
            Email        NVARCHAR (200) NULL,
            Phone        NVARCHAR (30)  NULL,
            PasswordHash NVARCHAR (500) NULL,
            Role         NVARCHAR (10)  NOT NULL CHECK (Role IN ('buyer', 'farmer', 'admin')),
            Status       NVARCHAR (10)  NOT NULL CHECK (Status IN ('pending', 'active', 'suspended')),
            Provider     NVARCHAR (20)  NULL,
            ProviderKey  NVARCHAR (200) NULL,
            CreatedAt    DATETIME2      DEFAULT SYSUTCDATETIME() NOT NULL
        );
        CREATE UNIQUE INDEX UX_Users_Provider
            ON dbo.Users(Provider, ProviderKey) WHERE Provider IS NOT NULL;
    END


GO
UPDATE dbo.Users
SET    Status = 'active'
WHERE  Status = 'pending';


GO
-- ===================== PRODUCTS =====================
IF OBJECT_ID('dbo.Products') IS NULL
    CREATE TABLE dbo.Products (
        Id          INT             IDENTITY PRIMARY KEY,
        FarmerId    INT             NULL, -- Users.Id of the farmer (NULL = not linked to an account)
        FarmerName  NVARCHAR (150)  NOT NULL,
        Name        NVARCHAR (150)  NOT NULL,
        Category    NVARCHAR (50)   NOT NULL,
        Price       DECIMAL (10, 2) NOT NULL CHECK (Price >= 0),
        Qty         INT             NOT NULL CHECK (Qty >= 0),
        Location    NVARCHAR (150)  DEFAULT '' NOT NULL,
        Description NVARCHAR (1000) DEFAULT '' NOT NULL,
        Unit        NVARCHAR (20)   DEFAULT 'kg' NOT NULL,
        UnitLabel   NVARCHAR (30)   DEFAULT 'kilogram' NOT NULL,
        ImageUrl    NVARCHAR (MAX)  NULL,
        Contact     NVARCHAR (50)   DEFAULT '' NOT NULL,
        Avail       NVARCHAR (5)    DEFAULT 'in' NOT NULL CHECK (Avail IN ('in', 'low', 'out')),
        CreatedAt   DATETIME2       DEFAULT SYSUTCDATETIME() NOT NULL
    );


GO
-- ===================== ORDERS =====================
IF OBJECT_ID('dbo.Orders') IS NULL
    CREATE TABLE dbo.Orders (
        Id           INT             IDENTITY PRIMARY KEY,
        ProductId    INT             NULL FOREIGN KEY REFERENCES dbo.Products (Id) ON DELETE SET NULL,
        ProductName  NVARCHAR (150)  NOT NULL,
        Price        DECIMAL (10, 2) NOT NULL,
        Qty          INT             NOT NULL CHECK (Qty > 0),
        Unit         NVARCHAR (20)   DEFAULT 'kg' NOT NULL,
        BuyerId      INT             NULL,
        BuyerName    NVARCHAR (150)  NOT NULL,
        Phone        NVARCHAR (30)   DEFAULT '' NOT NULL,
        Address      NVARCHAR (300)  DEFAULT '' NOT NULL,
        City         NVARCHAR (120)  DEFAULT '' NOT NULL,
        Postal       NVARCHAR (20)   DEFAULT '' NOT NULL,
        Payment      NVARCHAR (40)   DEFAULT 'Cash on delivery' NOT NULL,
        Delivery     NVARCHAR (20)   DEFAULT 'standard' NOT NULL,
        FarmerId     INT             NULL,
        FarmerName   NVARCHAR (150)  DEFAULT '' NOT NULL,
        Status       NVARCHAR (12)   DEFAULT 'pending' NOT NULL CHECK (Status IN ('pending', 'accepted', 'delivery', 'completed', 'declined', 'cancelled')),
        Rating       INT             NULL CHECK (Rating BETWEEN 1 AND 5),
        Comment      NVARCHAR (500)  NULL,
        Courier      NVARCHAR (60)   NULL,
        Tracking     NVARCHAR (40)   NULL,
        Notes        NVARCHAR (300)  NULL,
        CancelReason NVARCHAR (120)  NULL,
        CreatedAt    DATETIME2       DEFAULT SYSUTCDATETIME() NOT NULL
    );


GO
-- ===================== FARMING TIPS (GUIDES) =====================
IF OBJECT_ID('dbo.Guides') IS NULL
    CREATE TABLE dbo.Guides (
        Id        INT            IDENTITY PRIMARY KEY,
        Title     NVARCHAR (90)  NOT NULL,
        Topic     NVARCHAR (10)  NOT NULL CHECK (Topic IN ('planting', 'care', 'buyer')),
        Summary   NVARCHAR (400) DEFAULT '' NOT NULL,
        Content   NVARCHAR (MAX) NULL,
        Cover     NVARCHAR (MAX) NULL,
        Status    NVARCHAR (10)  DEFAULT 'draft' NOT NULL CHECK (Status IN ('draft', 'published')),
        ReadMin   INT            DEFAULT 3 NOT NULL,
        CreatedAt DATETIME2      DEFAULT SYSUTCDATETIME() NOT NULL,
        UpdatedAt DATETIME2      DEFAULT SYSUTCDATETIME() NOT NULL
    );


GO
-- ===================== ANNOUNCEMENTS =====================
IF OBJECT_ID('dbo.Announcements') IS NULL
    CREATE TABLE dbo.Announcements (
        Id          INT            IDENTITY PRIMARY KEY,
        Title       NVARCHAR (80)  NOT NULL,
        Message     NVARCHAR (400) NOT NULL,
        Cover       NVARCHAR (MAX) NULL,
        Audience    NVARCHAR (10)  DEFAULT 'everyone' NOT NULL CHECK (Audience IN ('everyone', 'farmers', 'buyers')),
        PublishDate DATE           NOT NULL,
        CreatedAt   DATETIME2      DEFAULT SYSUTCDATETIME() NOT NULL
    );