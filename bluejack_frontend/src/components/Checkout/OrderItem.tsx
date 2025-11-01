import { Flex, Text } from "@chakra-ui/react"
import { formatDate, formatIDR, toSentenceCase } from "@/utils/utils"
import { useNavigate } from "react-router"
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

interface OrderItemProps {
  order: OrderWithUsername
}

export const OrderItem = ({ order }: OrderItemProps) => {
  const nav = useNavigate()

  const redirectToOrderDetail = (orderId: string) => {
    nav(`/admin/orders/${orderId}`)
  }

  return (
    <Flex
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
      cursor="pointer"
      onClick={() => redirectToOrderDetail(order.id)}
    >
      <Flex flexDir="column" gap={1} flex={1}>

        <Text fontWeight="bold" fontSize="md">
          {order.id}
        </Text>

        <Text fontSize="sm" color="gray.600">
          {order.username}
        </Text>

      </Flex>

      <Flex align="center" gap={6}>

        <Text fontWeight="semibold" color="blue.500" minW="120px">
          {formatIDR(order.totalPrice)}
        </Text>

        <Flex
          bg={getStatusColor(order.status)}
          alignItems={"center"}
          justifyContent={"center"}
          px={3}
          py={1}
          borderRadius="full"
          minW="100px"
        >
          <Text color="white" fontWeight={"semibold"} fontSize={"sm"}>{toSentenceCase(order.status)}</Text>
        </Flex>

        <Text fontSize="sm" color="gray.600" minW="100px">
          {formatDate(order.createdAt)}
        </Text>

      </Flex>
    </Flex>
  )
}