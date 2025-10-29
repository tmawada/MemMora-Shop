import { Body, Controller, Get, Inject, Param, Post, Req, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { FileInterceptor } from "@nestjs/platform-express";
import { firstValueFrom } from "rxjs";
import { AuthGuard } from "src/guards/auth/auth.guard";
import { diskStorage } from "multer";
import { extname } from "path";

@Controller('api/product')
export class ProductController{

    constructor(@Inject("PRODUCT-SERVICE") private readonly productClient:ClientProxy) {}

    @Get('test')
    async getHello() {
        return await firstValueFrom( this.productClient.send("product-hello", {message: "From Api gateway"}))
    }

    @Post("item")
    @UseInterceptors(FileInterceptor('image', {
        storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + extname(file.originalname));
        },
        }),
    }))
    async createProduct(
        @UploadedFile() file: any,
        @Body() body: { name: string; price: number; description: string }
    ) {
        // Compose DTO with image path
        const itemDto = {
            name: body.name,
            price: Number(body.price),
            description: body.description,
            imgUrl: file.path,
        };

        console.log("Data item di Gateway: ", itemDto)

        try {
            return await firstValueFrom(this.productClient.send("create-product", itemDto));
        } 
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }

}