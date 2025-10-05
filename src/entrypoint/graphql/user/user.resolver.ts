import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserType } from '../dtos/user.type';
import { CreateUserUsecaseService } from '../../../application/usecases/create-user.usecase/create-user.usecase.service';
import { CreateUserInput } from '../dtos/user.input';

@Resolver(() => UserType)
export class UserResolver {
  constructor(
    private readonly createUserUsecaseService: CreateUserUsecaseService,
  ) {}

  @Query(() => String)
  hello(): string {
    return 'Hello World!';
  }

  @Mutation(() => UserType)
  async createUser(@Args('record') record: CreateUserInput): Promise<UserType> {
    return await this.createUserUsecaseService.execute(
      record.name,
      record.email,
    );
  }
}
