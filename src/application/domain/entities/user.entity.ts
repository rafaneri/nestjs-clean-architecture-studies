import { BaseEntity } from './base.entity';

export class User extends BaseEntity {
  public readonly name: string;
  public readonly email: string;

  constructor(partial?: Partial<User>) {
    super();
    Object.assign(this, partial);
  }
}
