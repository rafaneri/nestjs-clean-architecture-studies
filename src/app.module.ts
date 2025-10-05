import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { CreateUserUsecaseService } from './application/usecases/create-user.usecase/create-user.usecase.service';
import { CreateUserService } from './application/services/user/create-user/create-user.service';
import { UserResolver } from './entrypoint/graphql/user/user.resolver';
import { UserGatewayService } from './infrastructure/dataprovider/database/gateway/user-gateway/user-gateway.service';
import { MongooseModule } from '@nestjs/mongoose';
import {
  UserModel,
  UserSchema,
} from './infrastructure/dataprovider/database/models/user.model.schema';
import { UserRepositoryService } from './infrastructure/dataprovider/database/repository/user.repository.service';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nest'),
    MongooseModule.forFeature([{ name: UserModel.name, schema: UserSchema }]),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      graphiql: true,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
    }),
  ],
  providers: [
    CreateUserService,
    CreateUserUsecaseService,
    {
      provide: 'UserDataGateway',
      useClass: UserGatewayService,
    },
    UserResolver,
    UserRepositoryService,
  ],
})
export class AppModule {}
