export abstract class BaseEntity {
  public readonly _id: string;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(partial?: Partial<BaseEntity>) {
    Object.assign(this, partial);
  }
}
