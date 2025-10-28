import { Injectable } from '@nestjs/common';
import { RegisterDTO } from './dto/create-user-dto';
import { PrismaService } from './prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class UsersService {

  constructor(private prisma: PrismaService) {}
  
  async register(data: RegisterDTO)  {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          {email: data.email},
          {username: data.username.toLowerCase()}
        ]
      }
    });

    if (existingUser) {
      throw new RpcException({
        statusCode: 409,
        message: 'Email or username already exists'
      });
    }
    
    return await this.prisma.user.create({
      data:{
        email: data.email,
        username: data.username,
        password: data.password,
        name: data.name,
        role: "user"
      },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      }
    });
  }

  async findByUsername(username: string){
    return await this.prisma.user.findUnique({
      where: {username}
    })
  }

  async findByEmail(email: string){
    return await this.prisma.user.findUnique({
      where: {email}
    })
  }

  async getUser(userId: number) {
    return await this.prisma.user.findUnique({
      where: {id: userId}
    })
  }

  updateUser(id: string, userData: any): string {
    return `User with ID: ${id} updated`;
  }

  deleteUser(id: string): string {
    return `User with ID: ${id} deleted`;
  }

  getHello(body: {message: string})  {
    return `${body.message}, Hello from Users Service`;
  }
}