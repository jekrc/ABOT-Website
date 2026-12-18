SET NOCOUNT ON;
SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
GO

USE master;
GO

IF DB_ID(N'login.db') IS NULL
    CREATE DATABASE [login.db];
GO

USE [login.db];
GO

IF DB_NAME() <> N'login.db' SET NOEXEC ON;
GO

IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Users (
        Id           INT            IDENTITY(1,1) CONSTRAINT PK_Users PRIMARY KEY,
        Name         NVARCHAR (150) NOT NULL,
        Username     NVARCHAR (100) NOT NULL CONSTRAINT UQ_Users_Username UNIQUE,
        Email        NVARCHAR (200) NULL,
        Phone        NVARCHAR (30)  NULL,
        PasswordHash NVARCHAR (500) NULL,
        Role         NVARCHAR (10)  NOT NULL CONSTRAINT CK_Users_Role   CHECK (Role   IN ('buyer', 'farmer', 'admin')),
        Status       NVARCHAR (10)  NOT NULL CONSTRAINT CK_Users_Status CHECK (Status IN ('pending', 'active', 'suspended')),
        Provider     NVARCHAR (20)  NULL,
        ProviderKey  NVARCHAR (200) NULL,
        CreatedAt    DATETIME2      NOT NULL CONSTRAINT DF_Users_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'UX_Users_Provider' AND object_id = OBJECT_ID(N'dbo.Users'))
    CREATE UNIQUE INDEX UX_Users_Provider ON dbo.Users (Provider, ProviderKey) WHERE Provider IS NOT NULL;
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'UX_Users_Email' AND object_id = OBJECT_ID(N'dbo.Users'))
    CREATE UNIQUE INDEX UX_Users_Email ON dbo.Users (Email) WHERE Email IS NOT NULL;
GO

IF OBJECT_ID(N'dbo.Products', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Products (
        Id          INT             IDENTITY(1,1) CONSTRAINT PK_Products PRIMARY KEY,
        FarmerId    INT             NULL,
        FarmerName  NVARCHAR (150)  NOT NULL,
        Name        NVARCHAR (150)  NOT NULL,
        Category    NVARCHAR (50)   NOT NULL,
        Price       DECIMAL (10, 2) NOT NULL CONSTRAINT CK_Products_Price CHECK (Price >= 0),
        Qty         INT             NOT NULL CONSTRAINT CK_Products_Qty   CHECK (Qty >= 0),
        Location    NVARCHAR (150)  NOT NULL CONSTRAINT DF_Products_Location    DEFAULT '',
        Description NVARCHAR (1000) NOT NULL CONSTRAINT DF_Products_Description DEFAULT '',
        Unit        NVARCHAR (20)   NOT NULL CONSTRAINT DF_Products_Unit        DEFAULT 'kg',
        UnitLabel   NVARCHAR (30)   NOT NULL CONSTRAINT DF_Products_UnitLabel   DEFAULT 'kilogram',
        ImageUrl    NVARCHAR (MAX)  NULL,
        Contact     NVARCHAR (50)   NOT NULL CONSTRAINT DF_Products_Contact     DEFAULT '',
        Avail       NVARCHAR (5)    NOT NULL CONSTRAINT DF_Products_Avail       DEFAULT 'in'
                                    CONSTRAINT CK_Products_Avail CHECK (Avail IN ('in', 'low', 'out')),
        CreatedAt   DATETIME2       NOT NULL CONSTRAINT DF_Products_CreatedAt   DEFAULT SYSUTCDATETIME()
    );
END
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Products_FarmerId' AND object_id = OBJECT_ID(N'dbo.Products'))
    CREATE INDEX IX_Products_FarmerId ON dbo.Products (FarmerId);
GO

IF OBJECT_ID(N'dbo.Orders', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Orders (
        Id           INT             IDENTITY(1,1) CONSTRAINT PK_Orders PRIMARY KEY,
        ProductId    INT             NULL CONSTRAINT FK_Orders_Products REFERENCES dbo.Products (Id) ON DELETE SET NULL,
        ProductName  NVARCHAR (150)  NOT NULL,
        Price        DECIMAL (10, 2) NOT NULL,
        Qty          INT             NOT NULL CONSTRAINT CK_Orders_Qty CHECK (Qty > 0),
        Unit         NVARCHAR (20)   NOT NULL CONSTRAINT DF_Orders_Unit     DEFAULT 'kg',
        BuyerId      INT             NULL,
        BuyerName    NVARCHAR (150)  NOT NULL,
        Phone        NVARCHAR (30)   NOT NULL CONSTRAINT DF_Orders_Phone    DEFAULT '',
        Address      NVARCHAR (300)  NOT NULL CONSTRAINT DF_Orders_Address  DEFAULT '',
        City         NVARCHAR (120)  NOT NULL CONSTRAINT DF_Orders_City     DEFAULT '',
        Postal       NVARCHAR (20)   NOT NULL CONSTRAINT DF_Orders_Postal   DEFAULT '',
        Payment      NVARCHAR (40)   NOT NULL CONSTRAINT DF_Orders_Payment  DEFAULT 'Cash on delivery',
        Delivery     NVARCHAR (20)   NOT NULL CONSTRAINT DF_Orders_Delivery DEFAULT 'standard',
        FarmerId     INT             NULL,
        FarmerName   NVARCHAR (150)  NOT NULL CONSTRAINT DF_Orders_FarmerName DEFAULT '',
        Status       NVARCHAR (12)   NOT NULL CONSTRAINT DF_Orders_Status   DEFAULT 'pending'
                                     CONSTRAINT CK_Orders_Status CHECK (Status IN ('pending', 'accepted', 'delivery', 'completed', 'declined', 'cancelled')),
        Rating       INT             NULL CONSTRAINT CK_Orders_Rating CHECK (Rating BETWEEN 1 AND 5),
        Comment      NVARCHAR (500)  NULL,
        Courier      NVARCHAR (60)   NULL,
        Tracking     NVARCHAR (40)   NULL,
        Notes        NVARCHAR (300)  NULL,
        CancelReason NVARCHAR (120)  NULL,
        CreatedAt    DATETIME2       NOT NULL CONSTRAINT DF_Orders_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Orders_FarmerId' AND object_id = OBJECT_ID(N'dbo.Orders'))
    CREATE INDEX IX_Orders_FarmerId ON dbo.Orders (FarmerId);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Orders_BuyerId' AND object_id = OBJECT_ID(N'dbo.Orders'))
    CREATE INDEX IX_Orders_BuyerId ON dbo.Orders (BuyerId);
GO

IF OBJECT_ID(N'dbo.Guides', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Guides (
        Id        INT            IDENTITY(1,1) CONSTRAINT PK_Guides PRIMARY KEY,
        Title     NVARCHAR (90)  NOT NULL,
        Topic     NVARCHAR (10)  NOT NULL CONSTRAINT CK_Guides_Topic CHECK (Topic IN ('planting', 'care', 'buyer')),
        Summary   NVARCHAR (400) NOT NULL CONSTRAINT DF_Guides_Summary DEFAULT '',
        Content   NVARCHAR (MAX) NULL,
        Cover     NVARCHAR (MAX) NULL,
        Status    NVARCHAR (10)  NOT NULL CONSTRAINT DF_Guides_Status DEFAULT 'draft'
                                 CONSTRAINT CK_Guides_Status CHECK (Status IN ('draft', 'published')),
        ReadMin   INT            NOT NULL CONSTRAINT DF_Guides_ReadMin   DEFAULT 3,
        CreatedAt DATETIME2      NOT NULL CONSTRAINT DF_Guides_CreatedAt DEFAULT SYSUTCDATETIME(),
        UpdatedAt DATETIME2      NOT NULL CONSTRAINT DF_Guides_UpdatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

IF OBJECT_ID(N'dbo.Announcements', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Announcements (
        Id          INT            IDENTITY(1,1) CONSTRAINT PK_Announcements PRIMARY KEY,
        Title       NVARCHAR (80)  NOT NULL,
        Message     NVARCHAR (400) NOT NULL,
        Cover       NVARCHAR (MAX) NULL,
        Audience    NVARCHAR (10)  NOT NULL CONSTRAINT DF_Announcements_Audience DEFAULT 'everyone'
                                   CONSTRAINT CK_Announcements_Audience CHECK (Audience IN ('everyone', 'farmers', 'buyers')),
        PublishDate DATE           NOT NULL,
        CreatedAt   DATETIME2      NOT NULL CONSTRAINT DF_Announcements_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

IF COL_LENGTH(N'dbo.Orders', N'Rating')       IS NULL ALTER TABLE dbo.Orders ADD Rating       INT           NULL;
IF COL_LENGTH(N'dbo.Orders', N'Comment')      IS NULL ALTER TABLE dbo.Orders ADD Comment      NVARCHAR(500) NULL;
IF COL_LENGTH(N'dbo.Orders', N'Courier')      IS NULL ALTER TABLE dbo.Orders ADD Courier      NVARCHAR(60)  NULL;
IF COL_LENGTH(N'dbo.Orders', N'Tracking')     IS NULL ALTER TABLE dbo.Orders ADD Tracking     NVARCHAR(40)  NULL;
IF COL_LENGTH(N'dbo.Orders', N'Notes')        IS NULL ALTER TABLE dbo.Orders ADD Notes        NVARCHAR(300) NULL;
IF COL_LENGTH(N'dbo.Orders', N'CancelReason') IS NULL ALTER TABLE dbo.Orders ADD CancelReason NVARCHAR(120) NULL;
GO

UPDATE dbo.Users SET Role   = LOWER(LTRIM(RTRIM(Role)))  WHERE Role <> LOWER(LTRIM(RTRIM(Role)));
UPDATE dbo.Users SET Status = 'active'                   WHERE Status = 'pending';
GO

SELECT DB_NAME() AS CurrentDatabase;
SELECT name AS TableName FROM sys.tables ORDER BY name;
GO
SET NOEXEC OFF;
GO