import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user-dto';

@Controller()
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @MessagePattern("users-hello")
  async getHello(body: {message: string}): Promise<string> {
    return this.userService.getHello(body);
  }

  @MessagePattern("create-user")
  async createUser(@Payload() data: CreateUserDto){{
    return await this.userService.createUser(data);
  }}

  @MessagePattern("find-by-username")
  async findByUsername(@Payload() username: string) {
    return await this.userService.findByUsername(username);
  }

  @MessagePattern("get-user")
  async getUser(@Payload() userId: number) {
    return this.userService.getUser(userId)
  }

}