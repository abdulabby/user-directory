using Backend.Models;
using Microsoft.EntityFrameworkCore;
using System.Reflection;

namespace Backend.Data.Context
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<User> Users { get; set; }
    }
}
