import { Injectable } from '@nestjs/common';
import { User } from '../../domain/entities/user.entity';
import { CreateUserService } from '../../services/user/create-user/create-user.service';

@Injectable()
export class CreateUserUsecaseService {
  constructor(private readonly createUserService: CreateUserService) {}

  async execute(name: string, email: string): Promise<User> {
    return this.createUserService.create(name, email);
  }
}
