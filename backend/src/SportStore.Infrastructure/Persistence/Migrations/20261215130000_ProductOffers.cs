using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using SportStore.Infrastructure.Persistence;

namespace SportStore.Infrastructure.Persistence.Migrations;

[DbContext(typeof(SportStoreDbContext))]
[Migration("20261215130000_ProductOffers")]
public sealed class ProductOffers : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<decimal>(name: "OfferPrice", table: "products", type: "numeric(18,2)", precision: 18, scale: 2, nullable: true);
        migrationBuilder.AddColumn<string>(name: "OfferDiscountType", table: "products", type: "character varying(20)", maxLength: 20, nullable: true);
        migrationBuilder.AddColumn<decimal>(name: "OfferDiscountValue", table: "products", type: "numeric(18,2)", precision: 18, scale: 2, nullable: true);
        migrationBuilder.AddColumn<DateTimeOffset>(name: "OfferStartsAt", table: "products", type: "timestamp with time zone", nullable: true);
        migrationBuilder.AddColumn<DateTimeOffset>(name: "OfferEndsAt", table: "products", type: "timestamp with time zone", nullable: true);
        migrationBuilder.AddColumn<bool>(name: "IsOfferActive", table: "products", type: "boolean", nullable: false, defaultValue: false);
        migrationBuilder.CreateIndex(name: "IX_products_IsOfferActive_OfferStartsAt_OfferEndsAt", table: "products", columns: new[] { "IsOfferActive", "OfferStartsAt", "OfferEndsAt" });
    }
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(name: "IX_products_IsOfferActive_OfferStartsAt_OfferEndsAt", table: "products");
        migrationBuilder.DropColumn(name: "OfferPrice", table: "products");
        migrationBuilder.DropColumn(name: "OfferDiscountType", table: "products");
        migrationBuilder.DropColumn(name: "OfferDiscountValue", table: "products");
        migrationBuilder.DropColumn(name: "OfferStartsAt", table: "products");
        migrationBuilder.DropColumn(name: "OfferEndsAt", table: "products");
        migrationBuilder.DropColumn(name: "IsOfferActive", table: "products");
    }
}
