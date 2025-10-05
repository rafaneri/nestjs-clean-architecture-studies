import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { MongoBaseModel } from './mongo-base.model';
import { IsEmail, IsString, MinLength } from 'class-validator';

export type UserDocument = UserModel & Document;

@Schema({ timestamps: true })
export class UserModel extends MongoBaseModel {
  @Prop({ isRequired: true })
  @IsString()
  @MinLength(3)
  name: string;

  @Prop({ isRequired: true, unique: true })
  @IsEmail()
  email: string;
}

export const UserSchema = SchemaFactory.createForClass(UserModel);
