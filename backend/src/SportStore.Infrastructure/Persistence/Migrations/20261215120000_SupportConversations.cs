using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using SportStore.Infrastructure.Persistence;

namespace SportStore.Infrastructure.Persistence.Migrations;

[DbContext(typeof(SportStoreDbContext))]
[Migration("20261215120000_SupportConversations")]
public sealed class SupportConversations : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<Guid>(
            name: "CustomerId",
            table: "support_messages",
            type: "uuid",
            nullable: true);

        migrationBuilder.CreateIndex(
            name: "IX_support_messages_CustomerId",
            table: "support_messages",
            column: "CustomerId");

        migrationBuilder.AddForeignKey(
            name: "FK_support_messages_customers_CustomerId",
            table: "support_messages",
            column: "CustomerId",
            principalTable: "customers",
            principalColumn: "Id",
            onDelete: ReferentialAction.SetNull);

        migrationBuilder.CreateTable(
            name: "support_message_replies",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                SupportMessageId = table.Column<Guid>(type: "uuid", nullable: false),
                Sender = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                Message = table.Column<string>(type: "character varying(5000)", maxLength: 5000, nullable: false),
                CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_support_message_replies", x => x.Id);
                table.ForeignKey(
                    name: "FK_support_message_replies_support_messages_SupportMessageId",
                    column: x => x.SupportMessageId,
                    principalTable: "support_messages",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_support_message_replies_SupportMessageId_CreatedAt",
            table: "support_message_replies",
            columns: new[] { "SupportMessageId", "CreatedAt" });
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "support_message_replies");
        migrationBuilder.DropForeignKey(
            name: "FK_support_messages_customers_CustomerId",
            table: "support_messages");
        migrationBuilder.DropIndex(
            name: "IX_support_messages_CustomerId",
            table: "support_messages");
        migrationBuilder.DropColumn(
            name: "CustomerId",
            table: "support_messages");
    }
}
