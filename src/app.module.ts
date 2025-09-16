import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Account, AccountSchema } from './schemas/account.schema';
import { API, APISchema } from './schemas/api.schema';
import { Agency, AgencySchema } from './schemas/agency.schema';
import { Permission, PermissionSchema } from './schemas/permission.schema';
import { History, HistorySchema } from './schemas/history.schema';
import { Auth, AuthSchema } from './schemas/auth.schema';

// Controllers
import { AccountController } from './account/account.controller';
import { ApiController } from './api/api.controller';
import { AgencyController } from './agency/agency.controller';
import { PermissionController } from './permission/permission.controller';
import { HistoryController } from './history/history.controller';

// Services
import { AccountService } from './account/account.service';
import { ApiService } from './api/api.service';
import { AgencyService } from './agency/agency.service';
import { PermissionService } from './permission/permission.service';
import { HistoryService } from './history/history.service';

// Auth Module
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
    }),
    MongooseModule.forRoot('mongodb://localhost/nest'),
    MongooseModule.forFeature([
      { name: Account.name, schema: AccountSchema },
      { name: API.name, schema: APISchema },
      { name: Agency.name, schema: AgencySchema },
      { name: Permission.name, schema: PermissionSchema },
      { name: History.name, schema: HistorySchema },
      { name: Auth.name, schema: AuthSchema },
    ]),
    AuthModule,
  ],
  controllers: [
    AppController,
    AccountController,
    ApiController,
    AgencyController,
    PermissionController,
    HistoryController,
  ],
  providers: [
    AppService,
    AccountService,
    ApiService,
    AgencyService,
    PermissionService,
    HistoryService,
  ],
})
export class AppModule {}
