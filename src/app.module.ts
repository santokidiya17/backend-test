import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // 1. Add this import
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { TicketsModule } from './tickets/tickets.module';
import { CommentsModule } from './comments/comments.module';
import { StatusModule } from './status/status.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'diya@1795',
      database: 'backend_test',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule, 
    UsersModule, 
    RolesModule, 
    TicketsModule, 
    CommentsModule, 
    StatusModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}