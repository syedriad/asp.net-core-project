using Microsoft.EntityFrameworkCore;

namespace productManagementASPApi.Models
{
    public class EcommDBContext: DbContext
    {
        // Define a constructor that takes DbContextOptions and passes it to the base class constructor
        public EcommDBContext(DbContextOptions<EcommDBContext> options) : base(options)
       {
       }


        public DbSet<CategoryModel> CategoryModels { get; set; }

        public DbSet<ProductModel> ProductModels { get; set; }
    }
}
