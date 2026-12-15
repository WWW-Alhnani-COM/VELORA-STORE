namespace SportStore.Domain.Catalog;

public sealed class Product
{
    public Guid Id { get; private set; } = Guid.NewGuid();
    public Guid? CategoryId { get; private set; }
    public Category? Category { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string Brand { get; private set; } = string.Empty;
    public string? NameAr { get; private set; }
    public string Slug { get; private set; } = string.Empty;
    public string Sku { get; private set; } = string.Empty;
    public string Description { get; private set; } = string.Empty;
    public string? DescriptionAr { get; private set; }
    public string? ImageUrl { get; private set; }
    public string Currency { get; private set; } = "USD";
    public decimal BasePrice { get; private set; }
    public decimal? OfferPrice { get; private set; }
    public string? OfferDiscountType { get; private set; }
    public decimal? OfferDiscountValue { get; private set; }
    public DateTimeOffset? OfferStartsAt { get; private set; }
    public DateTimeOffset? OfferEndsAt { get; private set; }
    public bool IsOfferActive { get; private set; }
    public int StockQuantity { get; private set; }
    public bool IsFeatured { get; private set; }
    public bool IsPublished { get; private set; }
    public DateTimeOffset CreatedAt { get; private set; } = DateTimeOffset.UtcNow;

    private Product() { }

    public Product(string name, string slug, string sku, string description, decimal basePrice,
        string currency, int stockQuantity, Guid? categoryId)
    {
        Update(name, null, slug, sku, description, null, null, basePrice, currency,
            stockQuantity, false, false, categoryId);
    }


    public void SetBrand(string brand) => Brand = brand.Trim();

    public void SetOffer(string discountType, decimal discountValue, DateTimeOffset startsAt, DateTimeOffset endsAt, bool isActive)
    {
        if (discountType is not ("Percentage" or "FixedPrice")) throw new ArgumentException("Unsupported offer type.");
        if (discountValue <= 0 || (discountType == "Percentage" && discountValue > 100)) throw new ArgumentOutOfRangeException(nameof(discountValue));
        var offerPrice = discountType == "Percentage" ? Math.Round(BasePrice * (1m - discountValue / 100m), 2, MidpointRounding.AwayFromZero) : discountValue;
        if (offerPrice < 0 || offerPrice >= BasePrice) throw new ArgumentOutOfRangeException(nameof(discountValue), "Offer price must be lower than the regular price.");
        if (endsAt <= startsAt) throw new ArgumentException("Offer end must be after its start.");
        OfferDiscountType = discountType; OfferDiscountValue = discountValue; OfferPrice = offerPrice;
        OfferStartsAt = startsAt; OfferEndsAt = endsAt; IsOfferActive = isActive;
    }

    public void ClearOffer()
    {
        OfferPrice = null; OfferDiscountType = null; OfferDiscountValue = null;
        OfferStartsAt = null; OfferEndsAt = null; IsOfferActive = false;
    }

    public void AdjustStock(int quantityChange)
    {
        if (StockQuantity + quantityChange < 0)
            throw new InvalidOperationException("Stock cannot become negative.");
        StockQuantity += quantityChange;
    }

    public void Update(string name, string? nameAr, string slug, string sku, string description,
        string? descriptionAr, string? imageUrl, decimal basePrice, string currency,
        int stockQuantity, bool isFeatured, bool isPublished, Guid? categoryId)
    {
        Name = name.Trim();
        NameAr = string.IsNullOrWhiteSpace(nameAr) ? null : nameAr.Trim();
        Slug = slug.Trim().ToLowerInvariant();
        Sku = sku.Trim().ToUpperInvariant();
        Description = description.Trim();
        DescriptionAr = string.IsNullOrWhiteSpace(descriptionAr) ? null : descriptionAr.Trim();
        ImageUrl = string.IsNullOrWhiteSpace(imageUrl) ? null : imageUrl.Trim();
        if (BasePrice != basePrice && OfferPrice.HasValue) ClearOffer();
        BasePrice = basePrice;
        Currency = currency.Trim().ToUpperInvariant();
        StockQuantity = stockQuantity;
        IsFeatured = isFeatured;
        IsPublished = isPublished;
        CategoryId = categoryId;
    }
}
