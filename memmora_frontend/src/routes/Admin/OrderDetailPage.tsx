import { Box, Container, Heading, Flex, Text, VStack, Separator, HStack } from "@chakra-ui/react"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import { getCheckoutDetail } from "@/service/checkoutService"
import type { CheckoutItemProps, CheckoutProps } from "@/interfaces/product/product"
import { CheckoutItemComponent } from "@/components/Checkout/CheckoutItemComponent"
import { CustomSelect } from "@/components/CustomSelect"
import { formatDate, formatIDR, getStatusColor, toSentenceCase } from "@/utils/utils"
import { LuArrowLeft } from "react-icons/lu"
import { toaster } from "@/components/ui/toaster"
import { UpdateOrderStatus } from "@/service/orderService"
import { useAuth } from "@/context/AuthContext"

export const OrderDetailPage = () => {

  const { orderId } = useParams()
  
  const { role } = useAuth();
  const nav = useNavigate();

  const [orderDetails, setOrderDetails] = useState<CheckoutProps>()
  const [orderItems, setOrderItems] = useState<CheckoutItemProps[]>([])
  const [totalPrice, setTotalPrice] = useState(0)
  const [selectedStatus, setSelectedStatus] = useState("")

  const statusOptions = [
    { label: "Pending", value: "pending" },
    { label: "Processing", value: "processing" },
    { label: "Delivered", value: "delivered" },
    { label: "Cancelled", value: "cancelled" }
  ]

  useEffect(() => {
    const fetchOrderDetail = async () => {
      if (!orderId) return

      try {
        const res = await getCheckoutDetail(orderId)
        setOrderDetails(res)
        setSelectedStatus(res.status)

        const items = res.items || []
        setOrderItems(items)

        const total = items.reduce((sum: number, item: any) => {
          return sum + (item.price * item.quantity)
        }, 0)

        setTotalPrice(total)
      } catch (e) {
        console.error("Failed to fetch order details:", e)
        toaster.create({
          title: "Failed to load order details",
          type: "error"
        })
      }
    }

    fetchOrderDetail()
  }, [orderId])

  const handleStatusChange = async (newStatus: string) => {
    if (!orderId) return

    try {
      try{
        await UpdateOrderStatus(orderId, newStatus)
      }
      catch(e){
        console.log(e)
        return
      }
      setSelectedStatus(newStatus)
      
      toaster.create({
        title: "Order status updated successfully",
        type: "success"
      })

      setOrderDetails(prev => prev ? { ...prev, status: newStatus } : prev)
    } catch (e) {
      console.error("Failed to update order status:", e)
      toaster.create({
        title: "Failed to update order status",
        type: "error"
      })
    }
  }
  
  const navigateBack = () => {
    if(role === "admin"){
      nav("/admin/dashboard")
    }
    else{
      nav("/user")
    }
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="5xl" py={8}>
        
        <HStack
            color="blue.400"
            _hover={{ textDecoration: "underline" }}
            mb={8}
            onClick={navigateBack}
            cursor={"pointer"}
        >
            <LuArrowLeft size={16} />
            <Text fontSize={"sm"}> Back to order</Text>
        </HStack>

        <Flex justify="space-between" align="center" mb={8}>
          <Heading size="2xl" color="black">
            Order Details
          </Heading>
        </Flex>

        <Flex
          flexDir="column"
          bg="white"
          borderRadius="lg"
          border="1px solid"
          borderColor="gray.200"
          p={6}
          mb={6}
        >
          <VStack align="stretch" gap={4}>
            
            <Flex justify="space-between" align="center">
              <Text fontSize="sm" color="gray.600">
                Order ID
              </Text>
              <Text fontWeight="bold" fontSize="md">
                #{orderDetails?.id}
              </Text>
            </Flex>

            <Separator />

            <Flex justify="space-between" align="center">
              <Text fontSize="sm" color="gray.600">
                Order Date
              </Text>
              <Text fontWeight="medium" fontSize="md">
                {formatDate(orderDetails?.createdAt)}
              </Text>
            </Flex>

            <Separator />

            <Flex justify="space-between" alignItems="center">
              <Text fontSize="sm" color="gray.600">
                Order Status
              </Text>
              <Box w="200px">
                {
                  role === "admin" ?
                  <CustomSelect
                    options={statusOptions}
                    value={selectedStatus}
                    onValueChange={handleStatusChange}
                    placeholder="Select status"
                    useFirstAsDefault={false}
                  />
                  :
                  <Flex
                    w={"full"}
                    justifyContent={"flex-end"}
                  >
                    <Text
                      w={"fit-content"}
                      bg={getStatusColor(selectedStatus)}
                      px={3}
                      py={1}
                      borderRadius="full"
                      fontSize={"sm"}
                      color={"white"}
                      fontWeight={"bold"}
                    >
                      {toSentenceCase(selectedStatus)}
                    </Text>
                  </Flex>
                }
                
              </Box>
            </Flex>
          </VStack>
        </Flex>

        <Flex
          flexDir="column"
          bg="white"
          borderRadius="lg"
          border="1px solid"
          borderColor="gray.200"
          p={6}
          mb={6}
        >
          <Heading size="lg" mb={6}>
            Order Items
          </Heading>

          <VStack align="stretch" gap={0}>
            {orderItems.length === 0 ? (
              <Flex p={8} justify="center">
                <Text color="gray.600">No items found</Text>
              </Flex>
            ) : (
              orderItems.map((item, index) => (
                <CheckoutItemComponent key={index} {...item} />
              ))
            )}
          </VStack>
        </Flex>

        <Flex
          flexDir="column"
          bg="white"
          borderRadius="lg"
          border="1px solid"
          borderColor="gray.200"
          p={6}
        >
          <Flex justify="space-between" align="center">
            <Heading size="lg">Total Price</Heading>
            <Text fontWeight="bold" fontSize="3xl" color="blue.500">
              {formatIDR(totalPrice)}
            </Text>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}