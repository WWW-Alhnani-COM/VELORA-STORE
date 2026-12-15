using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using SportStore.Infrastructure.Persistence;

namespace SportStore.Infrastructure.Persistence.Migrations;

[DbContext(typeof(SportStoreDbContext))]
[Migration("20261215100000_SaudiRiyalCurrency")]
public sealed class SaudiRiyalCurrency : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.Sql("""
            UPDATE "products" SET "Currency" = 'SAR';
            UPDATE "store_settings" SET "DefaultCurrency" = 'SAR', "UpdatedAt" = NOW() WHERE "Id" = 1;
            """);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.Sql("""
            UPDATE "products" SET "Currency" = 'USD' WHERE "Currency" = 'SAR';
            UPDATE "store_settings" SET "DefaultCurrency" = 'USD', "UpdatedAt" = NOW() WHERE "Id" = 1;
            """);
    }
}
