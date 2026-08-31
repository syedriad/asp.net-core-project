using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using productManagementASPApi.Models;

namespace productManagementASPApi.Controllers
{
    [Route("api/categoryMaster")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        // Inject the EcommDBContext into the controller
        EcommDBContext _Context;

        // Constructor to initialize the EcommDBContext
        public CategoryController(EcommDBContext Context)
        {
            _Context = Context;
        }

        [HttpGet]
        [Route("getCategories")]
        public List<CategoryModel> GetAllCategories()
        {
            var categoryData = _Context.CategoryModels.ToList();
            return categoryData;
        }

        [HttpPost]
        [Route("createNewCategory")]
        
        public CategoryModel AddNew(CategoryModel obj)
        {
            _Context.CategoryModels.Add(obj);
            _Context.SaveChanges();
            return obj;

        }

        [HttpPut]
        [Route("updateCategory")]

        public CategoryModel Update(CategoryModel obj,int id)
        {
            var Category = _Context.CategoryModels.SingleOrDefault(m => m.categoryId == id);

            Category.categoryName = obj.categoryName;
            Category.categoryLogo = obj.categoryLogo;
            _Context.SaveChanges();

            return Category;

        }

        [HttpDelete("DeleteCategorybyId")]
        public bool Delete(int id)
        {
            var singleRecord = _Context.CategoryModels.Find(id);

            _Context.CategoryModels.Remove(singleRecord);
            _Context.SaveChanges();
            return true;
        }
    }

    
}
