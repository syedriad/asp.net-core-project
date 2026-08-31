using Microsoft.EntityFrameworkCore;
using productManagementASPApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Add the DbContext to the service container and configure it to use SQL Server with the connection string from appsettings.json
// The connection string is retrieved using builder.Configuration.GetConnectionString("ecomConnect")
builder.Services.AddDbContext<EcommDBContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("ecomConnect")));

// Add CORS policy
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

app.Run();