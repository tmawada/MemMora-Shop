import { Injectable } from '@nestjs/common';
import { ItemDTO } from './dto/ItemDto';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class ProductService {

  constructor(private prisma: PrismaService){}

  getHello(test: {message: string}): string {
    return `${test.message}, Hello from Product Service !`;
  }

  async createItem(data: ItemDTO) {

    console.log("Data di product service: ", data)

    return await this.prisma.item.create({
      data:{
        price: data.price,
        name: data.name ,
        description: data.description,
        imgUrl: data.imgUrl,
      },
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        imgUrl: true,
      }
    });
  }
}