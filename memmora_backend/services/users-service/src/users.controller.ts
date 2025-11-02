import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterDTO } from './dto/create-user-dto';
import { UpdateUserDTO } from './dto/update-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @MessagePattern("users-hello")
  async getHello(body: {message: string}): Promise<string> {
    return this.userService.getHello(body);
  }

  @MessagePattern("create-user")
  async createUser(@Payload() data: RegisterDTO){{
    return await this.userService.register(data);
  }}

  @MessagePattern("find-by-username")
  async findByUsername(@Payload() username: string) {
    return await this.userService.findByUsername(username);
  }

  @MessagePattern("get-user")
  async getUser(@Payload() userId: string) {
    return await this.userService.getUser(userId)
  }

  @MessagePattern("get-user-by-id")
  async getUserById(userId: string) {
    return await this.userService.getUserById(userId)
  }

  @MessagePattern("get-user-username")
  async getUserUsername(userId: string) {
    return await this.userService.getUserUsername(userId)
  }

  @MessagePattern("get-count-user")
  async getTotalUser() {
    return await this.userService.getTotalUser();
  }

  @MessagePattern("update-user")
  async updateUser(@Payload() data: { userId: string } & UpdateUserDTO) {
    return await this.userService.updateUser(data);
  }

}