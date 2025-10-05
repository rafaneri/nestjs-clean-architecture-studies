import { Test, TestingModule } from '@nestjs/testing';
import { CreateUserUsecaseService } from './create-user.usecase.service';

describe('CreateUserUsecaseService', () => {
  let service: CreateUserUsecaseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateUserUsecaseService],
    }).compile();

    service = module.get<CreateUserUsecaseService>(CreateUserUsecaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
