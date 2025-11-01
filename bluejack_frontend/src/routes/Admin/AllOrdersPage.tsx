import { Box, Container, Heading, Button, Flex, Text, Badge, Input, HStack } from "@chakra-ui/react"
import { formatDate, formatIDR, toSentenceCase } from "@/utils/utils"
import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { GetAllOrder } from "@/service/orderService"
import type { OrderWithUsername } from "@/interfaces/product/product"
import { LuArrowLeft, LuSearch } from "react-icons/lu"
import { CustomSelect } from "@/components/CustomSelect"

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

export const AllOrdersPage = () => {
  const [orderList, setOrderList] = useState<OrderWithUsername[]>([])
  const [filteredOrders, setFilteredOrders] = useState<OrderWithUsername[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const nav = useNavigate()

  const statusOptions = [
    { label: "All Status", value: "all" },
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

  // Filter orders based on search and status
  useEffect(() => {
    let filtered = orderList

    // Filter by search query (order ID or username)
    if (searchQuery) {
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.username.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status.toLowerCase() === statusFilter.toLowerCase())
    }

    setFilteredOrders(filtered)
  }, [searchQuery, statusFilter, orderList])

  const redirectToOrderDetail = (orderId: string) => {
    nav(`/admin/orders/${orderId}`)
  }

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
                <Text fontSize={"sm"}> Back to order</Text>
            </HStack>
        </a>

        {/* Header */}
        <Flex justify="space-between" align="center" mb={8}>
          <Heading size="2xl" color="black">
            All Orders
          </Heading>
          <Text color="gray.600" fontSize="lg">
            Total: {filteredOrders.length} orders
          </Text>
        </Flex>

        {/* Filters */}
        <Flex
          gap={4}
          mb={6}
          flexDir={{ base: "column", md: "row" }}
        >
          {/* Search */}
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

          {/* Status Filter */}
          <Box w={{ base: "full", md: "200px" }}>
            <CustomSelect
              options={statusOptions}
              value={statusFilter}
              onValueChange={setStatusFilter}
              placeholder="Filter by status"
            />
          </Box>
        </Flex>

        {/* Orders List */}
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
              ))
            )}
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}