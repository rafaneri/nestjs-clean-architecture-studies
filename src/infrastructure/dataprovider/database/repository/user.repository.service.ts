import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../../../../application/domain/entities/user.entity';
import { UserDocument, UserModel } from '../models/user.model.schema';
import { GenericMongoRepository } from './mongo/generic-mongo.repository';
import { Model } from 'mongoose';

@Injectable()
export class UserRepositoryService extends GenericMongoRepository<
  User,
  UserModel
> {
  constructor(
    @InjectModel(UserModel.name) protected readonly model: Model<UserDocument>,
  ) {
    super(model, User, UserModel);
  }
}
