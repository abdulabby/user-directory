using Backend.Models;

namespace Backend.ServiceLayer.UserServiceLayer
{
    public interface IUserService
    {
        Task<IEnumerable<User>> GetAllUsersAsync();
        Task<User?> GetUserByIdAsync(int id);
        Task<User> AddUserAsync(User userObj);
        Task<bool> UpdateUserAsync(int id, User userObj);
        Task<bool> DeleteUserAsync(int id);
    }
}
