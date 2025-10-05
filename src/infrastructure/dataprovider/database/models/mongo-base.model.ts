import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export abstract class MongoBaseModel {
  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;

  @Prop({ default: false })
  isDeleted?: boolean;
}
