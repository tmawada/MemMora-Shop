import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthController } from './app/auth/auth.controller';
import { UsersController } from './app/users/users.controller';
import { ProductController } from './app/product/product.controller';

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
      {
        name: "PRODUCT-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "product-service",
          port: 3003,
        }
      },
    ])
  ],
  controllers: [AppController, AuthController, UsersController, ProductController],
  providers: [AppService],
})
export class AppModule {}