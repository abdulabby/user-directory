using Backend.Infrastructure.GenericRepository;
using Backend.Infrastructure.UnitOfWork;
using Backend.Models;

namespace Backend.ServiceLayer.UserServiceLayer
{
    public class UserService : IUserService
    {
        private readonly IGenericRepository<User> _userRepo;
        private readonly IUnitOfWork _unitOfWork;
        public UserService(IGenericRepository<User> userRepo, IUnitOfWork unitOfWork)
        {
            _userRepo = userRepo;
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<User>> GetAllUsersAsync()
        {
            return await _userRepo.GetAllAsync();
        }

        public async Task<User?> GetUserByIdAsync(int id)
        {
            return await _userRepo.GetByIdAsync(id);
        }

        public async Task<User> AddUserAsync(User userObj)
        {
            var user = await _userRepo.AddAsync(userObj);
            await _unitOfWork.CommitAsync();
            return user;
        }

        public async Task<bool> UpdateUserAsync(int id, User userObj)
        {
            var user = await _userRepo.GetByIdAsync(id);
            if(user == null)
            {
                return false;
            }
            user.Name = userObj.Name;
            user.Age = userObj.Age;
            user.City = userObj.City;
            user.State = userObj.State;
            user.Pincode = userObj.Pincode;
            await _unitOfWork.CommitAsync();
            return true;
        }

        public async Task<bool> DeleteUserAsync(int id)
        {
            var user = await _userRepo.GetByIdAsync(id);
            if(user == null)
            {
                return false;
            }
            _userRepo.Delete(user);
            await _unitOfWork.CommitAsync();
            return true;
        }
    }
}
