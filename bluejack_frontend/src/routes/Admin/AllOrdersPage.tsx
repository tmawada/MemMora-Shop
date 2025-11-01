import { Box, Container, Heading, Flex, Text, Input, HStack } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { GetAllOrder } from "@/service/orderService"
import type { OrderWithUsername } from "@/interfaces/product/product"
import { LuArrowLeft, LuSearch } from "react-icons/lu"
import { CustomSelect } from "@/components/CustomSelect"
import { OrderItem } from "@/components/Checkout/OrderItem"

export const AllOrdersPage = () => {
  const [orderList, setOrderList] = useState<OrderWithUsername[]>([])
  const [filteredOrders, setFilteredOrders] = useState<OrderWithUsername[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const statusOptions = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Processing", value: "processing" },
    { label: "Delivered", value: "delivered" },
    { label: "Cancelled", value: "cancelled" }
  ]

  useEffect(() => {
    const fetchAllOrder = async () => {
      try {
        const res = await GetAllOrder()
        setOrderList(res)
        setFilteredOrders(res)
        console.log(res)
      } catch (e) {
        console.log(e)
      }
    }

    fetchAllOrder()
  }, [])

  useEffect(() => {
    let filtered = orderList

    if (searchQuery) {
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.username.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status.toLowerCase() === statusFilter.toLowerCase())
    }

    setFilteredOrders(filtered)
  }, [searchQuery, statusFilter, orderList])

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="7xl" py={8}>

        <a href="/admin/dashboard">
          <HStack
            color="blue.400"
            _hover={{ textDecoration: "underline" }}
            mb={8}
          >
            <LuArrowLeft size={16} />
            <Text fontSize={"sm"}> Back to Dashboard</Text>
          </HStack>
        </a>

        <Flex justify="space-between" align="center" mb={8}>
          <Heading size="2xl" color="black">
            All Orders
          </Heading>
          <Text color="gray.600" fontSize="lg">
            Total: {filteredOrders.length} orders
          </Text>
        </Flex>

        <Flex
          gap={4}
          mb={6}
          flexDir={{ base: "column", md: "row" }}
        >
            
          <Flex flex={1} position="relative">
            <Input
              placeholder="Search by Order ID or Username..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              bg="white"
              pl={10}
            />
            <Flex
              position="absolute"
              left={3}
              top="50%"
              transform="translateY(-50%)"
              color="gray.400"
            >
              <LuSearch size={20} />
            </Flex>
          </Flex>

          <Box w={{ base: "full", md: "200px" }}>
            <CustomSelect
              options={statusOptions}
              value={statusFilter}
              onValueChange={setStatusFilter}
              placeholder="Filter by status"
            />
          </Box>
        </Flex>

        <Flex
          flexDir="column"
          bg="white"
          borderRadius="lg"
          border="1px solid"
          borderColor="gray.200"
          p={6}
        >
          <Flex flexDir="column" gap={4}>
            {filteredOrders.length === 0 ? (
              <Flex p={12} justify="center" align="center" flexDir="column">
                <Text color="gray.600" fontSize="lg" mb={2}>
                  No orders found
                </Text>
                <Text color="gray.500" fontSize="sm">
                  {searchQuery || statusFilter !== "all"
                    ? "Try adjusting your filters"
                    : "No orders have been placed yet"}
                </Text>
              </Flex>
            ) : (
              filteredOrders.map((order) => (
                <OrderItem key={order.id} order={order} />
              ))
            )}
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}