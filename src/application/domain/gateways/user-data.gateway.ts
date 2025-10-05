import { User } from '../entities/user.entity';

export interface UserDataGateway {
  createUser(name: string, email: string): Promise<User>;
  getUserById(id: string): Promise<User | null>;
  updateUser(id: string, name?: string, email?: string): Promise<User | null>;
  deleteUser(id: string): Promise<void>;
}
