import { Controller, Get, Inject } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";

@Controller('api/users')
export class UsersController{

    constructor(@Inject("USERS-SERVICE") private readonly usersClient:ClientProxy) {}

    @Get('test')
    async getHello() {
        return await firstValueFrom( this.usersClient.send("users-hello", {message: "From Api gateway"}))
    }
}