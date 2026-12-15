using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using SportStore.Infrastructure.Persistence;
namespace SportStore.Infrastructure.Persistence.Migrations;
[DbContext(typeof(SportStoreDbContext))]
[Migration("20261215090000_VeloraPerfumeCatalog")]
public sealed class VeloraPerfumeCatalog:Migration{
 protected override void Up(MigrationBuilder migrationBuilder){
  migrationBuilder.Sql("""
   UPDATE "store_settings" SET "StoreName"='VELORA',"StoreNameAr"='دار فيلورا للعطور',"UpdatedAt"=NOW() WHERE "Id"=1;
   UPDATE "categories" SET "Name"='For Her',"NameAr"='عطور نسائية',"Slug"='for-her',"Description"='Elegant fragrances for her.',"DescriptionAr"='عطور أنيقة للمرأة.',"SortOrder"=1 WHERE "Id"='10000000-0000-0000-0000-000000000001';
   UPDATE "categories" SET "Name"='For Him',"NameAr"='عطور رجالية',"Slug"='for-him',"Description"='Distinctive fragrances for him.',"DescriptionAr"='عطور مميزة للرجل.',"SortOrder"=2 WHERE "Id"='10000000-0000-0000-0000-000000000002';
   UPDATE "categories" SET "Name"='Unisex',"NameAr"='عطور للجنسين',"Slug"='unisex',"Description"='Balanced compositions for everyone.',"DescriptionAr"='تركيبات متوازنة تناسب الجميع.',"SortOrder"=3 WHERE "Id"='10000000-0000-0000-0000-000000000003';
   UPDATE "categories" SET "Name"='Oriental',"NameAr"='عطور شرقية',"Slug"='oriental',"Description"='Warm woods, amber and rich oriental notes.',"DescriptionAr"='أخشاب دافئة وعنبر ونفحات شرقية غنية.',"SortOrder"=4 WHERE "Id"='10000000-0000-0000-0000-000000000004';
   UPDATE "products" AS p SET "CategoryId"=v.category_id,"Name"=v.name,"NameAr"=v.name_ar,"Brand"='VELORA',"Slug"=v.slug,"Sku"=v.sku,"Description"=v.description,"DescriptionAr"=v.description_ar,"BasePrice"=v.price,"ImageUrl"=NULL
   FROM (VALUES
   ('20000000-0000-0000-0000-000000000001'::uuid,'10000000-0000-0000-0000-000000000004'::uuid,'VELORA Amber Veil','فيلورا حجاب العنبر','VELORA','velora-amber-veil','VELORA-001','Warm amber, vanilla and soft woods in a comforting evening composition.','عنبر دافئ وفانيليا وأخشاب ناعمة في تركيبة مسائية غنية.',89),
   ('20000000-0000-0000-0000-000000000002'::uuid,'10000000-0000-0000-0000-000000000001'::uuid,'VELORA Rose Éclat','فيلورا تألق الورد','VELORA','velora-rose-eclat','VELORA-002','A luminous rose bouquet softened by musk and delicate citrus.','باقة ورد مشرقة يوازنها المسك ونفحات حمضية رقيقة.',79),
   ('20000000-0000-0000-0000-000000000003'::uuid,'10000000-0000-0000-0000-000000000004'::uuid,'VELORA Oud Noir','فيلورا عود نوار','VELORA','velora-oud-noir','VELORA-003','Deep oud and smoky woods layered with refined spice.','عود عميق وأخشاب مدخنة تتناغم مع توابل راقية.',119),
   ('20000000-0000-0000-0000-000000000004'::uuid,'10000000-0000-0000-0000-000000000003'::uuid,'VELORA Citrus Bloom','فيلورا زهر الحمضيات','VELORA','velora-citrus-bloom','VELORA-004','Bright bergamot and mandarin over a clean, airy musk base.','برغموت وماندرين منعشان فوق قاعدة مسك نظيفة وخفيفة.',75),
   ('20000000-0000-0000-0000-000000000005'::uuid,'10000000-0000-0000-0000-000000000003'::uuid,'VELORA Velvet Musk','فيلورا مسك مخملي','VELORA','velora-velvet-musk','VELORA-005','A soft skin-scent of white musk, cashmere woods and iris.','عطر قريب من البشرة بمسك أبيض وأخشاب كشميرية وسوسن.',85),
   ('20000000-0000-0000-0000-000000000006'::uuid,'10000000-0000-0000-0000-000000000002'::uuid,'VELORA Saffron Dusk','فيلورا غروب الزعفران','VELORA','velora-saffron-dusk','VELORA-006','Saffron, leather and dry woods create a confident signature.','زعفران وجلد وأخشاب جافة تمنح حضوراً واثقاً.',105),
   ('20000000-0000-0000-0000-000000000007'::uuid,'10000000-0000-0000-0000-000000000001'::uuid,'VELORA Jasmine Muse','فيلورا إلهام الياسمين','VELORA','velora-jasmine-muse','VELORA-007','Jasmine petals and orange blossom meet a creamy sandalwood finish.','بتلات الياسمين وزهر البرتقال مع لمسة نهائية من خشب الصندل.',82),
   ('20000000-0000-0000-0000-000000000008'::uuid,'10000000-0000-0000-0000-000000000002'::uuid,'VELORA Cedar Atlas','فيلورا أرز الأطلس','VELORA','velora-cedar-atlas','VELORA-008','Crisp aromatic notes grounded by cedar and vetiver.','نفحات عطرية نقية تستقر على الأرز والفيتيفر.',95),
   ('20000000-0000-0000-0000-000000000009'::uuid,'10000000-0000-0000-0000-000000000001'::uuid,'VELORA Vanilla Nocturne','فيلورا فانيليا الليل','VELORA','velora-vanilla-nocturne','VELORA-009','A rich vanilla accord with tonka bean and a subtle amber trail.','فانيليا غنية مع حبوب التونكا وأثر عنبري هادئ.',92),
   ('20000000-0000-0000-0000-000000000010'::uuid,'10000000-0000-0000-0000-000000000003'::uuid,'VELORA Sea Salt Neroli','فيلورا نيرولي وملح البحر','VELORA','velora-sea-salt-neroli','VELORA-010','Marine freshness and neroli with a bright mineral character.','انتعاش بحري ونيرولي بطابع معدني مشرق.',78),
   ('20000000-0000-0000-0000-000000000011'::uuid,'10000000-0000-0000-0000-000000000002'::uuid,'VELORA Leather Oud','فيلورا عود الجلد','VELORA','velora-leather-oud','VELORA-011','Smoothed leather, dark woods and a measured oud accord.','جلد ناعم وأخشاب داكنة ونفحات عود متوازنة.',125),
   ('20000000-0000-0000-0000-000000000012'::uuid,'10000000-0000-0000-0000-000000000001'::uuid,'VELORA Peony Silk','فيلورا حرير الفاوانيا','VELORA','velora-peony-silk','VELORA-012','Fresh peony and pear wrapped in sheer white musk.','فاوانيا منعشة وإجاص يلفهما مسك أبيض شفاف.',84),
   ('20000000-0000-0000-0000-000000000013'::uuid,'10000000-0000-0000-0000-000000000003'::uuid,'VELORA Fig & Sandal','فيلورا التين والصندل','VELORA','velora-fig-sandal','VELORA-013','Green fig and creamy sandalwood form a quiet, modern blend.','تين أخضر وصندل كريمي في مزيج عصري هادئ.',88),
   ('20000000-0000-0000-0000-000000000014'::uuid,'10000000-0000-0000-0000-000000000002'::uuid,'VELORA Midnight Spice','فيلورا توابل منتصف الليل','VELORA','velora-midnight-spice','VELORA-014','Cardamom and pepper over warm woods and amber resin.','هيل وفلفل فوق أخشاب دافئة وراتنجات عنبرية.',99),
   ('20000000-0000-0000-0000-000000000015'::uuid,'10000000-0000-0000-0000-000000000003'::uuid,'VELORA White Tea','فيلورا الشاي الأبيض','VELORA','velora-white-tea','VELORA-015','Delicate white tea, citrus peel and soft transparent woods.','شاي أبيض رقيق وقشور حمضيات وأخشاب شفافة ناعمة.',72),
   ('20000000-0000-0000-0000-000000000016'::uuid,'10000000-0000-0000-0000-000000000001'::uuid,'VELORA Golden Orchid','فيلورا الأوركيد الذهبي','VELORA','velora-golden-orchid','VELORA-016','Golden florals with a velvety vanilla and amber base.','زهور ذهبية مع قاعدة مخملية من الفانيليا والعنبر.',110),
   ('20000000-0000-0000-0000-000000000017'::uuid,'10000000-0000-0000-0000-000000000004'::uuid,'VELORA Desert Bloom','فيلورا زهرة الصحراء','VELORA','velora-desert-bloom','VELORA-017','A sunlit floral accord with dry spices and resinous warmth.','نفحات زهرية مضيئة مع توابل جافة ودفء راتنجي.',94),
   ('20000000-0000-0000-0000-000000000018'::uuid,'10000000-0000-0000-0000-000000000002'::uuid,'VELORA Blue Tonic','فيلورا بلو تونيك','VELORA','velora-blue-tonic','VELORA-018','Fresh aromatic accords with mineral woods and crisp musk.','نفحات عطرية منعشة مع أخشاب معدنية ومسك نقي.',86),
   ('20000000-0000-0000-0000-000000000019'::uuid,'10000000-0000-0000-0000-000000000001'::uuid,'VELORA Cashmere Rose','فيلورا ورد الكشمير','VELORA','velora-cashmere-rose','VELORA-019','Soft rose and powdery iris wrapped in cashmere woods.','ورد ناعم وسوسن بودري يلتفان بأخشاب الكشمير.',98),
   ('20000000-0000-0000-0000-000000000020'::uuid,'10000000-0000-0000-0000-000000000003'::uuid,'VELORA Signature Discovery','فيلورا مجموعة اكتشاف فيلورا','VELORA','velora-signature-discovery','VELORA-020','A discovery set designed to explore the VELORA fragrance signature.','مجموعة اكتشاف تتيح لك تجربة التوقيع العطري لمجموعة فيلورا.',49)
   ) AS v(id,category_id,name,name_ar,brand,slug,sku,description,description_ar,price)
   WHERE p."Id"=v.id;
  """);
 }
 protected override void Down(MigrationBuilder migrationBuilder){ }
}