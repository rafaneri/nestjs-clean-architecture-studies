import { Inject, Injectable } from '@nestjs/common';
import type { UserDataGateway } from '../../../domain/gateways/user-data.gateway';
import { User } from '../../../domain/entities/user.entity';

@Injectable()
export class CreateUserService {
  constructor(
    @Inject('UserDataGateway')
    private readonly userDataGateway: UserDataGateway,
  ) {}

  create(name: string, email: string): Promise<User> {
    return this.userDataGateway.createUser(name, email);
  }
}
