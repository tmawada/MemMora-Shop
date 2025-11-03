import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports:[
    ClientsModule.register([
      {
        name: "USERS-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "users-service",
          port: 3002,
        }
      },
    ]),
    JwtModule.register({
      secret: 'ryzen78845hs',
      signOptions:{
        expiresIn: '3h'
      }
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AppModule {}