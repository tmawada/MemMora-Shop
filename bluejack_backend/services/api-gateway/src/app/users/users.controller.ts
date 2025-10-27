import { Controller, Get, Inject, Req, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import { AuthGuard } from "src/guards/auth/auth.guard";

@Controller('api/users')
export class UsersController{

    constructor(@Inject("USERS-SERVICE") private readonly usersClient:ClientProxy) {}

    @Get('test')
    async getHello() {
        return await firstValueFrom( this.usersClient.send("users-hello", {message: "From Api gateway"}))
    }

    @UseGuards(AuthGuard)
    @Get('get-users')
    async getUser(@Req() req){
        const userId = req.user.userId;
        const user$ = this.usersClient.send("get-user", userId);
        
        return await firstValueFrom(user$);
        // return await firstValueFrom(this.usersClient.send("get-user", {}))
    }
}