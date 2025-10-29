import { useState } from "react"
import {
  Box,
  Container,
  Heading,
  Grid,
  Button,
  HStack,
  VStack,
  Text,
  Flex,
  Separator,
} from "@chakra-ui/react"
import { LuArrowLeft } from "react-icons/lu"
import { CartItem } from "@/components/Cart/CartItem"
import type { CartItemProps } from "@/interfaces/product/product"
import { formatIDR } from "@/utils/utils"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItemProps[]>([
    {
      id: 1,
      name: "Intel Core i9-13900K",
      price: 590000,
      quantity: 1,
      image: "./src/assets/react.svg",
    },
    {
      id: 2,
      name: "NVIDIA RTX 4090",
      price: 7590000,
      quantity: 1,
      image: "./src/assets/react.svg",
    },
  ])

  // Handler for quantity change
  const handleQuantityChange = (id: number, newQuantity: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  // Handler for removing item
  const handleRemove = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <Box minH="100vh" bg="white">
      <Container maxW="6xl" py={8}>
        <a href="/home-page">
          <HStack
            color="blue.400"
            _hover={{ textDecoration: "underline" }}
            mb={8}
          >
            <LuArrowLeft size={16} />
            <Text fontSize={"sm"}> Continue Shopping</Text>
          </HStack>
        </a>

        <Heading size="2xl" mb={8} color={"black"}>
          Shopping Cart
        </Heading>

        {cartItems.length === 0 ? (
          <Flex flexDir={"column"}>
            <Flex flexDir={"column"} textAlign="center" py={12}>
              <Text fontSize="xl" color="gray.600" mb={4}>
                Your cart is empty
              </Text>
              <a href="/home-page">
                <Button bg={"blue.400"} fontWeight={"bold"}>
                  Start Shopping
                </Button>
              </a>
            </Flex>
          </Flex>
        ) : (
          <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={8}>
            {/* Cart Items */}
            <VStack spacing={4} align="stretch">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  {...item}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                />
              ))}
            </VStack>

            {/* Order Summary */}
            <Box>
              <Flex flexDir={"column"} position={{ base: "static", lg: "sticky" }} top={24}>
                <Flex flexDir={"column"}>
                  <Heading size="md" mb={4}>
                    Order Summary
                  </Heading>
                  <VStack spacing={3} mb={6}>
                    <Flex justify="space-between" w="full">
                      <Text>Subtotal</Text>
                      <Text>{formatIDR(subtotal)}</Text>
                    </Flex>
                    <Flex justify="space-between" w="full">
                      <Text>Tax (10%)</Text>
                      <Text>{formatIDR(tax)}</Text>
                    </Flex>
                    <Separator orientation={"horizontal"} h={5} />
                    <Flex justify="space-between" w="full" fontWeight="bold" fontSize="lg">
                      <Text>Total</Text>
                      <Text color="primary.400">{formatIDR(total)}</Text>
                    </Flex>
                  </VStack>
                  <VStack spacing={3}>
                    <Button w="full" colorScheme="blue" size="lg">
                      Proceed to Checkout
                    </Button>
                    <Button w="full" variant="outline">
                      Continue Shopping
                    </Button>
                  </VStack>
                </Flex>
              </Flex>
            </Box>
          </Grid>
        )}
      </Container>
    </Box>
  )
}