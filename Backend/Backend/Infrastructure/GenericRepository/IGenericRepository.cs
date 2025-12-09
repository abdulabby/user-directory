namespace Backend.Infrastructure.GenericRepository
{
    public interface IGenericRepository<T> where T : class
    {
        Task<IEnumerable<T>> GetAllAsync();
        Task<T?> GetByIdAsync(int Id);
        Task<T> AddAsync(T entity);
        void Delete(T entity);
    }
}
