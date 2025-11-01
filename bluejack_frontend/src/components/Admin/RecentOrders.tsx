import { Flex, Heading, Button, Text, Badge } from "@chakra-ui/react"
import { formatDate, formatIDR, toSentenceCase } from "@/utils/utils"
import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { GetAllOrder } from "@/service/orderService"
import type { OrderWithUsername } from "@/interfaces/product/product"

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered":
      return "green"
    case "processing":
      return "blue"
    case "pending":
      return "orange"
    case "cancelled":
      return "red"
    default:
      return "gray"
  }
}

export const RecentOrders = () => {

  const [orderList, setOrderList] = useState<OrderWithUsername[]>([]);

  const nav = useNavigate()

  useEffect(() => {

    const fetchAllOrder = async () => {
      try{
        const res = await GetAllOrder();
        setOrderList(res);
        console.log(res);
      }
      catch(e){
        console.log(e)
      }
    }

    fetchAllOrder();

  }, [])

  const redirectToOrderDetail = (orderId: string) =>{
    nav(`/admin/orders/${orderId}`)
  }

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
          onClick={() => nav("/admin/orders")}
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
          orderList?.slice(0,3).map((order) => (
            <Flex
              key={order.id}
              p={4}
              borderRadius="md"
              border="1px solid"
              borderColor="gray.200"
              justify="space-between"
              align="center"
              transition="all 0.2s"
              _hover={{
                borderColor: "blue.300",
                boxShadow: "sm"
              }}
              cursor={"pointer"}
              onClick={() => { redirectToOrderDetail(order.id) }}
            >
              <Flex flexDir="column" gap={1}>
                <Text fontWeight="bold" fontSize="md">
                  {order.id}
                </Text>
                <Text fontSize="sm" color="gray.600">
                  {order.username}
                </Text>
              </Flex>

              <Flex align="center" gap={6}>
                <Text fontWeight="semibold" color="blue.500">
                  {formatIDR(order.totalPrice)}
                </Text>
                <Badge
                  bg={getStatusColor(order.status)}
                  color={"white"}
                  fontWeight={"semibold"}
                  px={3}
                  py={1}
                  borderRadius="full"
                >
                  {toSentenceCase(order.status)}
                </Badge>
                <Text fontSize="sm" color="gray.600" minW="100px">
                  {formatDate(order.createdAt)}
                </Text>
              </Flex>
            </Flex>
          ))
        )}
      </Flex>
    </Flex>
  )
}