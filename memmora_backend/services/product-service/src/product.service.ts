import { Injectable } from '@nestjs/common';
import { ItemDTO } from './dto/ItemDto';
import { PrismaService } from './prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';
import { CartDTO } from './dto/CartDto';

type CartProduct = {
  cartId: string;
  productId: string;
  name: string;
  imgUrl: string;
  price: number;
  quantity: number;
};

@Injectable()
export class ProductService {

  constructor(private prisma: PrismaService){}

  getHello(test: {message: string}): string {
    return `${test.message}, Hello from Product Service !`;
  }

  async createProduct(data: ItemDTO) {

    console.log("Data di product service: ", data)

    return await this.prisma.product.create({
      data:{
        name: data.name ,
        price: data.price,
        category: data.category,
        description: data.description,
        imgUrl: data.imgUrl,
        specifications: data.specifications,
      },
      select: {
        id: true,
        name: true,
        category: true,
        price: true,
        description: true,
        imgUrl: true,
        specifications: true,
      }
    });
  }

  async updateProduct(data: ItemDTO & { id: string }) {

    // console.log("Data di product service: ", data)

    return await this.prisma.product.update({
      where: {
        id: data.id
      },
      data:{
        name: data.name ,
        price: data.price,
        category: data.category,
        description: data.description,
        imgUrl: data.imgUrl,
        specifications: data.specifications,
      },
      select: {
        id: true,
        name: true,
        category: true,
        price: true,
        description: true,
        imgUrl: true,
        specifications: true,
      }
    });
  }

  async getAllProducts () {
    return await this.prisma.product.findMany({
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        imgUrl: true,
        category: true,
        specifications: true,
      }
    })
  }

  async getTotalProduct () {
    return await this.prisma.product.count();
  }

  async getProductDetails (id: string){
    try{
      return await this.prisma.product.findUnique({
        where: {id}
      })
    }
    catch(e){
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async createCart(cart: CartDTO) {

    console.log("Cart di product service: ", cart)

    return await this.prisma.cart.create({
      data:{
        userId: cart.userId,
        productId: cart.productId,
        quantity: cart.quantity

      },
      select: {
        id: true,
        userId: true,
        productId: true,
        quantity: true
      }
    });
  }

  async getUserCart(userId: string) {

    try{
      const cartList = await this.prisma.cart.findMany({
        where: {userId},
        select: {
          id: true,
          productId: true,
          quantity: true,
        }
      })

      const userCart: CartProduct[] = []

      for (const cart of cartList) {
        const product = await this.prisma.product.findUnique({
          where:{id: cart.productId},
          select: {
            id: true,
            name: true,
            imgUrl: true,
            price: true
          }
        })

        
        if (product) {
          
          const resData: CartProduct = {
              cartId: cart.id,
              productId: product?.id,
              name: product?.name,
              imgUrl: product?.imgUrl,
              price: product?.price,
              quantity: cart.quantity
          }

          userCart.push(resData)
        }
      }

      return userCart;
    }
    catch(e){
      throw new RpcException({
        statusCode: 500,
        message: e
      })
    }
  }

  async updateCartQuantity(data: {cartId: string, quantity: number} ) {

    return this.prisma.cart.update({
      where:{
        id: data.cartId
      },
      data: {
        quantity: data.quantity
      },
      select: {
        id: true,
        userId: true,
        productId: true,
        quantity: true
      }
    })
  }

  async removeProductFromCart(cartId: string){
    try{
      await this.prisma.cart.delete({
        where: {
          id: cartId
        },
        select: {
          id: true
        }
      })

      return {
        statusCode: 200,
        message: "Product successful remove from cart"
      }

    } 
    catch(e){
      throw new RpcException({
        statusCode: 500,
        message: e
      })
    }
  }

  async checkoutCart(userId: string) {
    
    const cartItems = await this.prisma.cart.findMany({
      where: { userId: userId }
    });

    if (cartItems.length === 0) {
      throw new RpcException('Cart is empty');
    }

    const checkout = await this.prisma.checkout.create({
      data: {
        userId: userId,
        status: 'pending',
      }
    });

    const checkoutItemsData = cartItems.map(item => ({
      checkoutId: checkout.id,
      productId: item.productId,
      quantity: item.quantity
    }));

    await this.prisma.checkoutItem.createMany({
      data: checkoutItemsData
    });

    await this.prisma.cart.deleteMany({
      where: { userId: userId }
    });

    return { checkoutId: checkout.id, status: 'success' };
  }

  async getUserCheckouts(userId: string) {
    try {
      return await this.prisma.checkout.findMany({
        where: { userId },
        select: {
          id: true,
          createdAt: true,
          status: true
        }
      });
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async getCheckoutDetail(checkoutId: string) {
    try {
      
      const checkout = await this.prisma.checkout.findUnique({
        where: { id: checkoutId },
        select: {
          id: true,
          userId: true,
          createdAt: true,
          status: true,
          items: {
            select: {
              productId: true,
              quantity: true
            }
          }
        }
      });

      if (!checkout) {
        throw new RpcException('Checkout not found');
      }

      const detailedItems = await Promise.all(
        checkout.items.map(async item => {
          const product = await this.prisma.product.findUnique({
            where: { id: item.productId },
            select: {
              id: true,
              name: true,
              imgUrl: true,
              price: true
            }
          });
          return {
            productId: item.productId,
            quantity: item.quantity,
            name: product?.name,
            imgUrl: product?.imgUrl,
            price: product?.price
          };
        })
      );

      return {
        ...checkout,
        items: detailedItems
      };
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async getTotalRevenue() {
    
    try {
      const completedCheckouts = await this.prisma.checkout.findMany({
        where: { status: 'delivered' },
        select: {
          items: {
            select: {
              productId: true,
              quantity: true
            }
          }
        }
      });

      let totalRevenue = 0;

      for (const checkout of completedCheckouts) {
        for (const item of checkout.items) {
          const product = await this.prisma.product.findUnique({
            where: { id: item.productId },
            select: { price: true }
          });
          if (product) {
            totalRevenue += product.price * item.quantity;
          }
        }
      }

      return { totalRevenue };
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async getAllOrders() {
    try {
      const orders = await this.prisma.checkout.findMany({
        select: {
            id: true,
            userId: true,
            createdAt: true,
            items: {
              select: {
                productId: true,
                quantity: true
              }
            },
            status: true
          }
        });

        const ordersWithTotalPrice = await Promise.all(orders.map(async order => {
          let totalPrice = 0;
          for (const item of order.items) {
            const product = await this.prisma.product.findUnique({
              where: { id: item.productId },
              select: { price: true }
            });
            if (product) {
              totalPrice += product.price * item.quantity;
            }
          }
          return {
            ...order,
            totalPrice
          };
        })
      );

      return ordersWithTotalPrice;
    } 
    catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async getAllPendingOrders() {
    try {
      return await this.prisma.checkout.findMany({
        where: { status: 'pending' },
        select: {
          id: true,
          userId: true,
          createdAt: true,
          items: true,
          status: true
        }
      });
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async countPendingOrders() {
    try {
      return await this.prisma.checkout.count({
        where: { status: 'pending' }
      });
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async updateOrderStatus(data: {orderId: string, status: string}) {
    try {
      return await this.prisma.checkout.update({
        where: {
          id : data.orderId
        },
        data: {
          status: data.status
        }
      });
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async deleteProduct(productId: string) {
    try {
      await this.prisma.product.delete({
        where: {
          id: productId
        }
      });

      return {
        statusCode: 200,
        message: "Product successfully deleted"
      };
    } catch (e) {
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

}