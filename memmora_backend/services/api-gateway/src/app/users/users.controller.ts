import { Body, Controller, Get, Inject, Patch, Query, Req, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import { AuthGuard } from "src/guards/auth/auth.guard";

@Controller("api/users")
export class UsersController{

    constructor(@Inject("USERS-SERVICE") private readonly usersClient:ClientProxy) {}

    @Get("test")
    async getHello() {
        return await firstValueFrom( this.usersClient.send("users-hello", {message: "From Api gateway"}))
    }

    @Get("count")
    async getTotalUser(){
        try {
            return await firstValueFrom(this.usersClient.send("get-count-user", {}));
        } catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }

    @Get("user/id")
    async getUserById(@Query("userId") userId: string){
        try {
            return await firstValueFrom(this.usersClient.send("get-user-by-id", userId));
        } catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }

    @Get("user/username")
    async getUserUsername(@Query("userId") userId: string){
        try {
            return await firstValueFrom(this.usersClient.send("get-user-username", userId));
        } catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }

    @UseGuards(AuthGuard)
    @Get("get-user")
    async getUser(@Req() req){
        const userId = req.user.userId;
        const user$ = this.usersClient.send("get-user", userId);
        
        return await firstValueFrom(user$);
    }

    @Patch("update")
    async updateUser(
        @Body() body: {
            userId: string;
            name?: string;
            username?: string;
            email?: string;
            password?: string;
        }
    ) {
        
        try {
            return await firstValueFrom(this.usersClient.send("update-user", body));
        } 
        catch (e) {
            console.error("Error updating user:", e);
            throw e;
        }
    }
    
    
}