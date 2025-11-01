import {
  Box,
  Container,
  Heading,
  Grid,
  Button,
  VStack,
  HStack,
  Text,
  Input,
  Badge,
  Flex,
} from "@chakra-ui/react"
import { useAuth } from "@/context/AuthContext"
import { LuArrowLeft } from "react-icons/lu"

export const UserPage = ()=> {

  const { username, logout } = useAuth()

  if (!username) {
    return (
      <Box minH="100vh" bg="white" display="flex" alignItems="center" justifyContent="center">
        <Flex 
            flexDir={"column"}
            maxW="md"
        >
          <Flex textAlign="center">
            <Text fontSize="lg" color="gray.600" mb={4}>
              Please log in to view your profile
            </Text>
            <a href="/login">
              <Button colorScheme="blue">Go to Login</Button>
            </a>
          </Flex>
        </Flex>
      </Box>
    )
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <Box minH="100vh" bg="white">
      {/* <Navigation user={user} onLogout={logout} /> */}

      <Container maxW="4xl" py={8}>
        <a href="/">
          <HStack color="primary.400" _hover={{ textDecoration: "underline" }} mb={8}>
            <LuArrowLeft size={16} />
            <Text>Back to Home</Text>
          </HStack>
        </a>

        <Grid templateColumns={{ base: "1fr", md: "1fr 2fr" }} gap={8}>
          {/* Sidebar */}
          <Flex>
            <Flex textAlign="center">
              {/* <Ava name={username} size="2xl" bg="primary.400" color="white" mb={4} /> */}
              <Heading size="md" mb={1}>
                {username}
              </Heading>
              <Text color="gray.600" mb={6}>
                {/* {user.email} */}
              </Text>
              {/* <Button w="full" variant="outline" leftIcon={<LogOut size={16} />} onClick={handleLogout}> */}
                {/* Logout
              </Button> */}
            </Flex>
          </Flex>

          {/* Main Content */}
          <VStack align="stretch">
            {/* Profile Information */}
            <Flex>
              <Flex>
                <Heading size="lg" mb={6}>
                  Profile Information
                </Heading>
                <VStack>
                  <Flex>
                    <Text>Full Name</Text>
                    <Input value={username} bg="gray.100" disabled/>
                  </Flex>
                  <Flex>
                    <Text>Email</Text>
                    <Input value={username} bg="gray.100" disabled />
                  </Flex>
                  <Button colorScheme="blue" w="full">
                    Edit Profile
                  </Button>
                </VStack>
              </Flex>
            </Flex>

            {/* Order History */}
            <Flex>
              <Flex>
                <Heading size="lg" mb={6}>
                  Order History
                </Heading>
                <VStack >
                  <Box w="full" border="1px solid" borderColor="gray.200" rounded="lg" p={4}>
                    <HStack justify="space-between" mb={2}>
                      <VStack align="start">
                        <Text fontWeight="semibold">Order #12345</Text>
                        <Text fontSize="sm" color="gray.600">
                          October 25, 2024
                        </Text>
                      </VStack>
                      <Badge colorScheme="green">Delivered</Badge>
                    </HStack>
                    <Text mb={2}>Intel Core i9-13900K</Text>
                    <Text fontWeight="bold" color="primary.400">
                      $589.99
                    </Text>
                  </Box>

                  <Box w="full" border="1px solid" borderColor="gray.200" rounded="lg" p={4}>
                    <HStack justify="space-between" mb={2}>
                      <VStack align="start">
                        <Text fontWeight="semibold">Order #12344</Text>
                        <Text fontSize="sm" color="gray.600">
                          October 20, 2024
                        </Text>
                      </VStack>
                      <Badge colorScheme="blue">Processing</Badge>
                    </HStack>
                    <Text mb={2}>NVIDIA RTX 4090</Text>
                    <Text fontWeight="bold" color="primary.400">
                      $1,599.99
                    </Text>
                  </Box>
                </VStack>
              </Flex>
            </Flex>

            {/* Wishlist */}
            <Flex>
              <Flex>
                <Heading size="lg" mb={6}>
                  Wishlist
                </Heading>
                <VStack py={8} textAlign="center">
                  <Text color="gray.600">Your wishlist is empty</Text>
                  <a href="/">
                    <Button variant="outline">Browse Products</Button>
                  </a>
                </VStack>
              </Flex>
            </Flex>
          </VStack>
        </Grid>
      </Container>
    </Box>
  )
}
