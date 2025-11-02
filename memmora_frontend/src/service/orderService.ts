import axiosInstance from "@/utils/axiosInstance";
import { GetUserUsername } from "./userService";
import type { Order, OrderWithUsername } from "@/interfaces/product/product";

export const GetAllOrder = async (): Promise<OrderWithUsername[]> => {
    try {
        const res = await axiosInstance.get("/api/product/all-order");
        const orders: Order[] = res.data;
        
        const ordersWithUsernames = await Promise.all(
            orders.map(async (order) => {
                try {
                    const res = await GetUserUsername(order.userId);
                    return {
                        ...order,
                        username: res.username
                    };
                } catch (e) {
                    console.error(`Failed to fetch username for userId: ${order.userId}`, e);
                    return {
                        ...order,
                        username: "Unknown User"
                    };
                }
            })
        );
        
        console.log("Orders with usernames:", ordersWithUsernames);
        return ordersWithUsernames;
    }
    catch(e){
        console.log(e);
        throw e;
    }
}

export const GetPendingOrder = async () => {
    try{
        const res = await axiosInstance.get("/api/product/pending-order", {});
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const GetCountPendingOrder = async () => {
    try{
        const res = await axiosInstance.get("/api/product/pending-order/count", {});
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const UpdateOrderStatus = async (orderId: string, status: string) => {
    try{
        const res = await axiosInstance.patch("/api/product/order", {
            orderId:orderId,
            status: status
        });
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}