using task_api.DTOs;
using task_api.Models;
using TaskStatus = task_api.Models.TaskStatus;

namespace task_api.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskItemDto>> GetAllTasksAsync();
        Task<IEnumerable<TaskItemDto>> GetTasksByStatusAsync(TaskStatus status);
        Task<TaskItemDto?> GetTaskByIdAsync(int id);
        Task<TaskItemDto> CreateTaskAsync(CreateTaskItemDto createTaskDto);
        Task<TaskItemDto?> UpdateTaskAsync(int id, UpdateTaskItemDto updateTaskDto);
        Task<bool> DeleteTaskAsync(int id);
    }
}
