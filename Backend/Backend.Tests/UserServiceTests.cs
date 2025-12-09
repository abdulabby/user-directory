using Backend.Infrastructure.GenericRepository;
using Backend.Infrastructure.UnitOfWork;
using Backend.Models;
using Backend.ServiceLayer.UserServiceLayer;
using Moq;

namespace Backend.Tests
{
    public class UserServiceTests
    {
        private readonly Mock<IGenericRepository<User>> _repoMock;
        private readonly Mock<IUnitOfWork> _uowMock;
        private readonly UserService _service;

        public UserServiceTests()
        {
            _repoMock = new Mock<IGenericRepository<User>>();
            _uowMock = new Mock<IUnitOfWork>();
            _service = new UserService(_repoMock.Object, _uowMock.Object);
        }

        [Fact]
        public async Task GetAllUsers_ReturnsUsers()
        {
            // Arrange
            var users = new List<User>
        {
            new User { Id = 1, Name = "A" },
            new User { Id = 2, Name = "B" }
        };

            _repoMock.Setup(r => r.GetAllAsync())
                     .ReturnsAsync(users);

            // Act
            var result = await _service.GetAllUsersAsync();

            // Assert
            Assert.Equal(2, ((List<User>)result).Count);
            _repoMock.Verify(r => r.GetAllAsync(), Times.Once);
        }

        [Fact]
        public async Task GetUserById_WhenExists_ReturnsUser()
        {
            var user = new User { Id = 1, Name = "Test" };
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(user);

            var result = await _service.GetUserByIdAsync(1);

            Assert.NotNull(result);
            Assert.Equal("Test", result!.Name);
        }

        [Fact]
        public async Task GetUserById_WhenNotFound_ReturnsNull()
        {
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((User?)null);

            var result = await _service.GetUserByIdAsync(1);

            Assert.Null(result);
        }

        [Fact]
        public async Task AddUser_CallsRepositoryAndUnitOfWork()
        {
            var user = new User { Name = "New User" };
            _repoMock.Setup(r => r.AddAsync(user)).ReturnsAsync(user);

            var result = await _service.AddUserAsync(user);

            Assert.Equal("New User", result.Name);
            _repoMock.Verify(r => r.AddAsync(It.IsAny<User>()), Times.Once);
            _uowMock.Verify(u => u.CommitAsync(), Times.Once);
        }

        [Fact]
        public async Task UpdateUser_WhenExists_ReturnsTrue_AndSaves()
        {
            var existing = new User { Id = 1, Name = "Old Name" };
            var updated = new User { Id = 1, Name = "New Name" };

            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(existing);

            var result = await _service.UpdateUserAsync(1, updated);

            Assert.True(result);
            Assert.Equal("New Name", existing.Name);
            _uowMock.Verify(u => u.CommitAsync(), Times.Once);
        }

        [Fact]
        public async Task UpdateUser_WhenNotFound_ReturnsFalse()
        {
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((User?)null);

            var updated = new User { Id = 1, Name = "New Name" };
            var result = await _service.UpdateUserAsync(1, updated);

            Assert.False(result);
            _uowMock.Verify(u => u.CommitAsync(), Times.Never);
        }

        [Fact]
        public async Task DeleteUser_WhenExists_ReturnsTrue_AndDeletes()
        {
            var user = new User { Id = 1 };
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(user);

            var result = await _service.DeleteUserAsync(1);

            Assert.True(result);
            _repoMock.Verify(r => r.Delete(user), Times.Once);
            _uowMock.Verify(u => u.CommitAsync(), Times.Once);
        }

        [Fact]
        public async Task DeleteUser_WhenNotFound_ReturnsFalse()
        {
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((User?)null);

            var result = await _service.DeleteUserAsync(1);

            Assert.False(result);
            _repoMock.Verify(r => r.Delete(It.IsAny<User>()), Times.Never);
            _uowMock.Verify(u => u.CommitAsync(), Times.Never);
        }
    }
}