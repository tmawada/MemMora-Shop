import { Flex, Heading, Button, Text } from "@chakra-ui/react"
import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { GetAllOrder } from "@/service/orderService"
import type { OrderWithUsername } from "@/interfaces/product/product"
import { OrderItem } from "../Checkout/OrderItem"

export const RecentOrders = () => {

  const [orderList, setOrderList] = useState<OrderWithUsername[]>([]);

  const nav = useNavigate()

  useEffect(() => {

    const fetchAllOrder = async () => {
      try{
        const res = await GetAllOrder();
        setOrderList(res);
        // console.log(res);
      }
      catch(e){
        console.log(e)
      }
    }

    fetchAllOrder();

  }, [])

  return (
    <Flex
      flexDir="column"
      bg="white"
      borderRadius="lg"
      border="1px solid"
      borderColor="gray.200"
      p={6}
    >
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Recent Orders</Heading>
        <Button
          variant="outline"
          colorScheme="blue"
          size="sm"
          onClick={() => nav("/admin/orders-list")}
        >
          View All
        </Button>
      </Flex>

      <Flex flexDir="column" gap={4}>
        {orderList?.length === 0 ? (
          <Flex p={12} justify="center" align="center" flexDir="column">
            <Text color="gray.600" fontSize="lg">
              No recent orders
            </Text>
          </Flex>
        ) : (
          orderList?.slice(0, 3).map((order) => (
            <OrderItem key={order.id} order={order} />
          ))
        )}
      </Flex>
    </Flex>
  )
}