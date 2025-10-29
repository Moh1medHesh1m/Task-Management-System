import { TaskDocument } from '../schemas/task.schema';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

export interface ITaskRepository {
  create(createTaskDto: CreateTaskDto, createdBy: string): Promise<TaskDocument>;
  findAll(): Promise<TaskDocument[]>;
  findById(id: string): Promise<TaskDocument | null>;
  findByAssignedTo(userId: string): Promise<TaskDocument[]>;
  findByCreatedBy(userId: string): Promise<TaskDocument[]>;
  update(id: string, updateTaskDto: UpdateTaskDto): Promise<TaskDocument | null>;
  delete(id: string): Promise<boolean>;
}
