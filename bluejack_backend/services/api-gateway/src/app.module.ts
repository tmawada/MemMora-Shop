import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthController } from './app/auth/auth.controller';
import { UsersController } from './app/users/users.controller';

@Module({
  imports:[
    ClientsModule.register([
      {
        name: "AUTH-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "auth-service",
          port: 3001,
        }
      },
      {
        name: "USERS-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "users-service",
          port: 3002,
        }
      },
    ])
  ],
  controllers: [AppController, AuthController, UsersController],
  providers: [AppService],
})
export class AppModule {}