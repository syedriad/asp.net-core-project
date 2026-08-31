using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using productManagementASPApi.Models;

namespace productManagementASPApi.Controllers
{
    [Route("api/products")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        EcommDBContext _context;

        public ProductController(EcommDBContext context)
        {
            _context = context;
        }


        [HttpGet("getAllProducts")]
        public IActionResult getProducts()
        {
            var list = _context.ProductModels.ToList();
            return Ok(list);
        }

        [HttpPost("createNewProduct")]
        public IActionResult AddNew(ProductModel obj)
        {
            var isExist = _context.ProductModels.FirstOrDefault(m => m.productName == obj.productName);
            if(isExist == null)
            {
                _context.ProductModels.Add(obj);
                _context.SaveChanges();
                return Created ("product created successfully", obj);

            }
            else
            {
                return BadRequest(new {message = "Product with this Name already exists" });
            }
        }


        [HttpPut("updateProduct")]
        public IActionResult Update(ProductModel obj)
        {
            _context.ProductModels.Update(obj);
            _context.SaveChanges();
            return NoContent();
        }


        [HttpDelete("DeleteProduct")]
        public IActionResult Delete(int id)
        {
            var data = _context.ProductModels.FirstOrDefault(m => m.productId == id);
            if (data != null)
            {
                _context.ProductModels.Remove(data);
                _context.SaveChanges();
                return StatusCode(204, new {message= "Product Deleted"});

            }
            else
            {
                return StatusCode(405, new { message = "Product not found" });
            }
        }
    }
}
