namespace Backend.Infrastructure.UnitOfWork
{
    public interface IUnitOfWork
    {
        Task CommitAsync();
    }
}
