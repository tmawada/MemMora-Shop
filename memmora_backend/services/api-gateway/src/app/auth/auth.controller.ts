import { Body, Controller, Get, HttpException, HttpStatus, Inject, Post } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";

@Controller('api/auth')
export class AuthController{

    constructor(@Inject("AUTH-SERVICE") private readonly authClient:ClientProxy) {}

    @Get('test')
    async getHello() {
        return await firstValueFrom( this.authClient.send("auth-hello", {message: "From Api gateway"}))
    }

    @Post('register')
    async register(@Body() registerDto: any) {
        try {
            return await firstValueFrom(this.authClient.send("register", registerDto));
        } 
        catch (err) {
            throw new HttpException(
                err.message || 'Registration failed',
                err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }

    @Post('login')
    async login(@Body() loginDto: any) {
        try{
            return await firstValueFrom(this.authClient.send("login", loginDto));
        }
        catch(err){
            throw new HttpException(
                err.message || 'Login failed',
                err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
}