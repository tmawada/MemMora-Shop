import { Flex } from "@chakra-ui/react"
import { useNavigate } from "react-router"

export const OrderItem = () => {
    
    const nav = useNavigate()

    const redirectToOrderDetail = (orderId: string) => {
        nav(`/admin/orders/${orderId}`)
    }

    return(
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
            <Badge
                bg={getStatusColor(order.status)}
                color="white"
                fontWeight="semibold"
                px={3}
                py={1}
                borderRadius="full"
                minW="100px"
                textAlign="center"
            >
                {toSentenceCase(order.status)}
            </Badge>
            <Text fontSize="sm" color="gray.600" minW="100px">
                {formatDate(order.createdAt)}
            </Text>
            </Flex>
        </Flex>
    )

}