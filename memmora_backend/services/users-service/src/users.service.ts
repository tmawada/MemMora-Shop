import { Injectable } from '@nestjs/common';
import { RegisterDTO } from './dto/create-user-dto';
import { PrismaService } from './prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';
import { UpdateUserDTO } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(private prisma: PrismaService) {}
  
  async register(data: RegisterDTO)  {
    const existingEmail = await this.prisma.user.findFirst({
      where: {
        email: data.email,
      }
    });

    if (existingEmail) {
      throw new RpcException({
        statusCode: 409,
        message: 'Email already exists'
      });
    }

    const existingUsername= await this.prisma.user.findFirst({
      where: {
        username: data.username.toLowerCase()
      }
    });

    if (existingUsername) {
      throw new RpcException({
        statusCode: 409,
        message: 'Username already exists'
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
      where: {username},
      select: {
        id: true,
        username: true,
        email: true,
        password: true,
        role: true,
      }
    })
  }

  async findByEmail(email: string){
    return await this.prisma.user.findUnique({
      where: {email}
    })
  }

  async getUser(userId: string) {
    return await this.prisma.user.findUnique({
      where: {id: userId}
    })
  }

  async getUserById(userId: string) {
    return await this.prisma.user.findUnique({
      where: {id: userId}
    })
  }

  async getUserUsername(userId: string) {
    return await this.prisma.user.findUnique({
      where: {id: userId},
      select: {
        username: true
      }
    })
  }

  async getTotalUser() {
    try{
      return await this.prisma.user.count({
        where: { role: 'user' }
      });
    }
    catch(e){
      console.error(e);
      throw e
    }
      
  }

  async updateUser(data: { userId: string } & UpdateUserDTO) {
    try {
      const { userId, name, username, email, password } = data;

      const existingUser = await this.prisma.user.findUnique({
        where: { id: userId }
      });

      if (!existingUser) {
        throw new RpcException({
          statusCode: 404,
          message: 'User not found'
        });
      }

      if (username && username !== existingUser.username) {
        const usernameExists = await this.prisma.user.findFirst({
          where: {
            username: username.toLowerCase(),
            NOT: { id: userId }
          }
        });

        if (usernameExists) {
          throw new RpcException({
            statusCode: 409,
            message: 'Username already exists'
          });
        }
      }

      if (email && email !== existingUser.email) {
        const emailExists = await this.prisma.user.findFirst({
          where: {
            email: email,
            NOT: { id: userId }
          }
        });

        if (emailExists) {
          throw new RpcException({
            statusCode: 409,
            message: 'Email already exists'
          });
        }
      }

      const updateData: any = {};
      
      if (name !== undefined) updateData.name = name;
      if (username !== undefined) updateData.username = username;
      if (email !== undefined) updateData.email = email;
      
      if (password !== undefined && password !== '') {
        const hashedPassword = await bcrypt.hash(password, 10);
        updateData.password = hashedPassword;
      }

      const updatedUser = await this.prisma.user.update({
        where: { id: userId },
        data: updateData,
        select: {
          id: true,
          email: true,
          username: true,
          name: true,
          role: true,
          createdAt: true,
        }
      });

      return updatedUser;
    } catch (e) {
      if (e instanceof RpcException) {
        throw e;
      }
      throw new RpcException({
        statusCode: 500,
        message: e.message || 'Failed to update user'
      });
    }
  }

  // deleteUser(id: string): string {
  //   return `User with ID: ${id} deleted`;
  // }

  getHello(body: {message: string})  {
    return `${body.message}, Hello from Users Service`;
  }
}