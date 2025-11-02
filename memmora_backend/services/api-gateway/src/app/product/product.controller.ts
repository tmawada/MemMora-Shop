import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Query, Req, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { FileInterceptor } from "@nestjs/platform-express";
import { first, firstValueFrom } from "rxjs";
import { AuthGuard } from "src/guards/auth/auth.guard";
import { diskStorage } from "multer";
import { extname } from "path";

@Controller("api/product")
export class ProductController{

    constructor(@Inject("PRODUCT-SERVICE") private readonly productClient:ClientProxy) {}

    @Get("test")
    async getHello() {
        return await firstValueFrom( this.productClient.send("product-hello", {message: "From Api gateway"}))
    }

    @Post("item")
    @UseInterceptors(FileInterceptor("image", {
        storage: diskStorage({
        destination: "./uploads",
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + extname(file.originalname));
        },
        }),
    }))
    async createProduct(
        @UploadedFile() file: any,
        @Body() body: { 
            name: string; 
            price: number; 
            description: string; 
            category: string; 
            specifications:Record<string, string>
        }
    ) {

        console.log("Test", body)
        console.log("Test", file.path)
        const itemDto = {
            name: body.name,
            price: Number(body.price),
            description: body.description,
            imgUrl: file.path.replace(/\\/g, "/"),
            category: body.category,
            specifications: typeof body.specifications === "string"
                ? JSON.parse(body.specifications)
                : body.specifications
        };

        // console.log("Data item di Gateway: ", itemDto)

        try {
            return await firstValueFrom(this.productClient.send("create-product", itemDto));
        } 
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }

    @Patch("item/:id")
    @UseInterceptors(FileInterceptor("image", {
        storage: diskStorage({
        destination: "./uploads",
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + extname(file.originalname));
        },
        }),
    }))
    async updateProduct(
        @Param("id") id: string,
        @UploadedFile() file: any,
        @Body() body: { 
            name: string; 
            price: number; 
            description: string; 
            category: string; 
            specifications:Record<string, string>
        }
    ) {
        const itemDto = {
            id,
            name: body.name,
            price: Number(body.price),
            description: body.description,
            imgUrl: file?.path ? file.path.replace(/\\/g, "/") : undefined,
            category: body.category,
            specifications: typeof body.specifications === "string"
                ? JSON.parse(body.specifications)
                : body.specifications
        };

        // console.log("Data item di Gateway: ", itemDto)

        try {
            return await firstValueFrom(this.productClient.send("update-product", itemDto));
        } 
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }

    @Get("item")
    async getProducts() {
        try{
            return await firstValueFrom(this.productClient.send("get-products",{}))
        }
        catch(e){
            console.log("Err Get Products: ", e);
            throw e;
        }
    }

    @Get("item/count")
    async getTotalProduct() {
        return await firstValueFrom(this.productClient.send("get-total-product", {}))
    }

    @Post("detail")
    async getProductDetail(@Body() body :{id: string}) {
        // console.log("ID di Gateway: ", body.id)
        try{
            return await firstValueFrom(this.productClient.send("product", body.id))
        }
        catch(e){
            console.log("Err Get Products: ", e);
            throw e;
        }
    }

    @Post("cart")
    async createCart(
        @Body() body: {
            userId: string; 
            productId: string; 
            quantity: string; 
        }
    ) {

        // console.log("userId: ",body.userId)

        const cart = {
            userId: body.userId,
            productId: body.productId,
            quantity: Number(body.quantity),
        };

        // console.log("Cart: ", cart)

        try{
            return await firstValueFrom(this.productClient.send("create-cart", cart))
        }
        catch(e){
            console.log("Err Get Products: ", e);
            throw e;
        }
    }

    @Post("/user/cart-items")
    async getUserCart(@Body() body:{userId: string}) {

        try{
            return await firstValueFrom(this.productClient.send("get-user-cart", body.userId))
        }   
        catch(e){
            console.log("Err Get Cart: ", e)
            throw e;
        }
    }

    @Patch("/user/cart-items")
    async updateCartQuantity(@Body() body:{
        cartId: string,
        quantity: string 
    }){

        const data = {
            cartId: body.cartId,
            quantity: Number(body.quantity)
        }

        // console.log("Cart: item", data)

        try{
            return await firstValueFrom(this.productClient.send("update-cart-quantity", data))
        }
        catch(e){
            console.log("Err Get Cart: ", e)
            throw e;
        }
    }

    @Delete("/user/cart-items")
    async removeProductFromCart(
        @Body() body:{cartId: string}
    ){
        try{
            return await firstValueFrom(this.productClient.send("remove-cart-product", body.cartId))
        }
        catch(e){
            console.log("Err Get Cart: ", e)
            throw e;
        }
    }

    @Post("checkout")
    async checkoutCart(@Body() body: { userId: string }) {
        return await firstValueFrom(this.productClient.send("checkout-cart", body.userId));
    }

    @Get("checkout")
    async getUserCheckouts(@Query("userId") userId: string ) {
        try {
            return await firstValueFrom(this.productClient.send("get-user-checkouts", userId));
        } 
        catch (e) {
            console.error("Error fetching user checkouts:", e);
            throw e;
        }
    }

    @Get("/checkout/details")
    async getCheckoutDetail(@Query("checkoutId") checkoutId: string ) {

        try {
            return await firstValueFrom(this.productClient.send("get-checkout-detail", checkoutId));
        } 
        catch (e) {
            console.error("Error fetching checkout detail:", e);
            throw e;
        }
    }

    @Get("/revenue")
    async getTotalRevenue() {

        try {
            return await firstValueFrom(this.productClient.send("get-total-revenue", {}));
        } 
        catch (e) {
            console.error("Error fetching revenue:", e);
            throw e;
        }
    }

    @Get("/all-order")
    async getAllOrders() {
        try {
            return await firstValueFrom(this.productClient.send("get-all-order", {}));
        } 
        catch (e) {
            console.error("Error fetching all order:", e);
            throw e;
        }
    }

    @Get("/pending-order")
    async getAllPendingOrders() {

        try {
            return await firstValueFrom(this.productClient.send("get-pending-order", {}));
        } 
        catch (e) {
            console.error("Error fetching pending order :", e);
            throw e;
        }
    }

    @Get("/pending-order/count")
    async countPendingOrders() {

        try {
            return await firstValueFrom(this.productClient.send("count-pending-order", {}));
        } 
        catch (e) {
            console.error("Error fetching count pending order detail:", e);
            throw e;
        }
    }

    @Patch("/order")
    async updateOrderStatus(@Body() body: {orderId: string, status: string}) {

        try {
            return await firstValueFrom(this.productClient.send("update-order-status", body));
        } 
        catch (e) {
            console.error("Error fetching count pending order detail:", e);
            throw e;
        }
    }

    @Delete("item")
    async deleteProduct(@Body() body: {productId: string}) {
        try {
            return await firstValueFrom(this.productClient.send("delete-product", body.productId));
        } 
        catch (e) {
            console.error("Error deleting product:", e);
            throw e;
        }
    }
}