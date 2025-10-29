import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskRepository } from './repositories/task.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskDocument } from './schemas/task.schema';

@Injectable()
export class TasksService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<TaskDocument> {
    return this.taskRepository.create(createTaskDto, userId);
  }

  async findAll(): Promise<TaskDocument[]> {
    return this.taskRepository.findAll();
  }

  async findById(id: string): Promise<TaskDocument> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async findByAssignedTo(userId: string): Promise<TaskDocument[]> {
    return this.taskRepository.findByAssignedTo(userId);
  }

  async findByCreatedBy(userId: string): Promise<TaskDocument[]> {
    return this.taskRepository.findByCreatedBy(userId);
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<TaskDocument> {
    const task = await this.taskRepository.update(id, updateTaskDto);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.taskRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
  }
}
