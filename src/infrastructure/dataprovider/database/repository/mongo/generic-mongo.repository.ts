import { Document, Model } from 'mongoose';
import { validateOrReject } from 'class-validator';
import {
  plainToInstance,
  instanceToPlain,
  ClassConstructor,
} from 'class-transformer';

export abstract class GenericMongoRepository<T, M> {
  constructor(
    protected readonly model: Model<Document & M>,
    private readonly domainClass: ClassConstructor<T>,
    private readonly modelClass: ClassConstructor<M>,
  ) {}

  async create(data: Partial<T>): Promise<T> {
    const entity = this.toModel(data);
    await validateOrReject(entity as object);
    const createdEntity = new this.model(instanceToPlain(entity));
    const saved = await createdEntity.save();

    return this.toDomain(saved.toObject());
  }

  async findById(id: string): Promise<T | null> {
    const model = await this.model.findById(id).lean().exec();
    return model ? this.toDomain(model) : null;
  }

  protected toDomain(model: any): T {
    return plainToInstance(this.domainClass, model);
  }

  protected toModel(domain: Partial<T>): M {
    const plain = instanceToPlain(domain);
    return plainToInstance(this.modelClass, plain);
  }
}
