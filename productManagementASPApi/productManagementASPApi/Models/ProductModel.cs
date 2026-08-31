using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace productManagementASPApi.Models
{

    [Table("productTbl")]
    public class ProductModel
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int productId { get; set; }

        public int catId { get; set; }
        public string productName { get; set; } = string.Empty;
        [MaxLength(50)]
        public string shortName { get; set; } = string.Empty;
        [MaxLength(10)]
        public double price { get; set; }

        public string description { get; set; } = string.Empty;
        [MaxLength(1000)]
        public Nullable<DateTime> createdDate { get; set; } 

        public Nullable<DateTime> modifiedDate { get; set; } 
    }
}
