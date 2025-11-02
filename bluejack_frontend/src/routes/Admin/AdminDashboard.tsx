import { Box, Container, Heading, Flex, Text } from "@chakra-ui/react"
import { DashboardStats } from "@/components/Admin/DashboardStats"
import { RecentOrders } from "@/components/Admin/RecentOrders"

export const AdminDashboard = () => {
  
  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="7xl" py={8}>
        
        <Flex justify="space-between" align="center" mb={8}>
          <Flex flexDir="column">
            <Heading size="2xl" color="black">
              Admin Dashboard
            </Heading>
            <Text color="gray.600" mt={2}>
              Welcome back! Here's what's happening today.
            </Text>
          </Flex>
          <Flex gap={3}>
            {/* <Button
              bg="blue.400"
              color="white"
              fontWeight="bold"
              _hover={{ bg: "blue.500" }}
              onClick={() => navigate("/admin/add-product")}
            >
              Add Product
            </Button> */}
          </Flex>
        </Flex>

        <DashboardStats />

        <Box mt={8}>
          <RecentOrders />
        </Box>

      </Container>
    </Box>
  )
}