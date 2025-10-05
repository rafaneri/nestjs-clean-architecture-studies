import { Injectable } from '@nestjs/common';
import { UserDataGateway } from '../../../../../application/domain/gateways/user-data.gateway';
import { UserRepositoryService } from '../../repository/user.repository.service';
import { User } from '../../../../../application/domain/entities/user.entity';

@Injectable()
export class UserGatewayService implements UserDataGateway {
  constructor(private readonly userRepository: UserRepositoryService) {}

  createUser(name: string, email: string): Promise<User> {
    return this.userRepository.create({
      name,
      email,
    });
  }

  getUserById(id: string): Promise<User | null> {
    throw new Error('Method not implemented.');
  }

  updateUser(id: string, name?: string, email?: string): Promise<User | null> {
    throw new Error('Method not implemented.');
  }

  deleteUser(id: string): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
