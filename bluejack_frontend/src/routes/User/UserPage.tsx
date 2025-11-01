import {
  Box,
  Container,
  Heading,
  Button,
  VStack,
  HStack,
  Text,
  Flex,
  Separator,
} from "@chakra-ui/react"
import { useAuth } from "@/context/AuthContext"
import { LuArrowLeft, LuUserRound } from "react-icons/lu"
import { useEffect, useState } from "react"
import { getUserCheckouts } from "@/service/checkoutService"
import { CheckoutItem } from "@/components/Checkout/CheckoutItem"

export const UserPage = () => {
  const {userId, username, email, logout} = useAuth();

  const [userCheckout, setUserCheckout] = useState<{id: string}[]>([]);

  useEffect(() => {
    const fetchUserCheckout = async () => {

      if(!userId) return;

      try {
        const res = await getUserCheckouts(userId);
        setUserCheckout(res);
      } catch (e) {
        console.error("Failed to fetch checkouts:", e);
      }
    }

    fetchUserCheckout();
  }, [userId]);

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="6xl" py={8}>
        <a href="/home-page">
          <HStack 
            color="blue.400" 
            _hover={{ textDecoration: "underline" }} 
            mb={8}
          >
            <LuArrowLeft size={16} />
            <Text fontSize="sm">Back to Home</Text>
          </HStack>
        </a>

        <Heading size="2xl" mb={8} color="black">
          My Account
        </Heading>

        <Flex 
          gap={8}
          flexDir={{ base: "column", lg: "row" }}
          w="full"
        >
          {/* Profile Sidebar */}
          <Flex
            flexDir="column"
            w={{ base: "full", lg: "350px" }}
            h="fit-content"
            bg="white"
            borderRadius="lg"
            p={6}
            border="1px solid"
            borderColor="gray.200"
            position={{ base: "static", lg: "sticky" }}
            top={24}
          >
            <VStack gap={4}>
              <Flex
                align="center"
                justify="center"
                border="2px solid"
                borderColor="blue.400"
                borderRadius="full"
                w="80px"
                h="80px"
                bg="blue.50"
              >
                <LuUserRound size="2.5rem" color="#3b82f6" />
              </Flex>
              
              <VStack gap={1}>
                <Heading size="lg">
                  {username || "User"}
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  {email || "Ga ada email"}
                </Text>
              </VStack>

              <VStack w="full" gap={2}>
                <Button 
                  w="full" 
                  bg="blue.400" 
                  color="white"
                  fontWeight="bold"
                  _hover={{ bg: "blue.500" }}
                >
                  Edit Profile
                </Button>
                <Button 
                  w="full" 
                  variant="outline"
                  colorScheme="red"
                  fontWeight="bold"
                  onClick={logout}
                >
                  Logout
                </Button>
              </VStack>
            </VStack>
          </Flex>

          {/* Order History */}
          <Flex flexDir="column" flex={1}>
            <Heading size="lg" mb={6}>
              Order History
            </Heading>
            
            {
              userCheckout.length === 0 ? 
              <Flex
                flexDir={"column"} 
                textAlign="center" 
                py={12}
                bg="white"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="lg"
                p={6}
                transition="all 0.2s"
                _hover={{ 
                    borderColor: "blue.300",
                    boxShadow: "md"
                }}
              >
                <Text 
                  fontSize="xl" 
                  color="gray.600" 
                  mb={4}
                >
                  There's no order yet
                </Text>
                <a href="/home-page">
                  <Button bg={"blue.400"} fontWeight={"bold"}>
                    Start Shopping
                  </Button>
                </a>
              </Flex>
              :
              <Flex
                w={"full"}
                flexDir={"column"}
              >
                {
                  userCheckout.map((checkout) => (
                    <CheckoutItem key={checkout.id} checkoutId={checkout.id}/>
                  ))
                }
              </Flex>

            }
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}