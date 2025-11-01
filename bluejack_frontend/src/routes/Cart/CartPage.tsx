import { useEffect, useState } from "react"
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
import { getUserCart, updateCartQuantity } from "@/service/cartService"
import { useAuth } from "@/context/AuthContext"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItemProps[]>([])

  const { userId } = useAuth()

  const handleQuantityChange = async (id: string, newQuantity: number) => {

    const cartItem = cartItems.find(item => item.productId === id)
  
    if (cartItem) {
      try {
        // Update quantity in backend
        await updateCartQuantity({
          cartId: cartItem.cartId, // Make sure/your CartItemProps has an 'id' field for the cart entry
          quantity: newQuantity
        })
        console.log("Quantity updated successfully")
      } catch (e) {
        console.error("Failed to update quantity:", e)
        // Optionally revert the UI change if backend update fails
      }
    }

    setCartItems(items =>
      items.map(item =>
        item.productId === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const handleRemove = (id: string) => {
    setCartItems(items => items.filter(item => item.productId !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  useEffect(() => {
    const fetchUserCart = async () => {

      if(!userId) return; 

      const res = await getUserCart(userId);
      setCartItems(res)
      console.log(res);
    }

    fetchUserCart();
  },[userId])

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
            <VStack align="stretch">
              {cartItems.map((item) => (
                <CartItem
                  key={item.productId}
                  {...item}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                />
              ))}
            </VStack>

            {/* Order Summary */}
            <Flex
              flexDir={"column"}
              h={"fit-content"}
            >
              <Flex 
                flexDir={"column"} 
                position={{ base: "static", lg: "sticky" }} 
                top={24}
              >
                <Flex
                  flexDir={"column"}
                  border={"1px solid"}
                  px={5}
                  py={4}
                  borderColor={"gray.300"}
                  borderRadius={6}
                >
                  <Heading size="xl" mb={4}>
                    Order Summary
                  </Heading>
                  <VStack mb={6}>

                    <Flex justify="space-between" w="full">
                      <Text>Subtotal</Text>
                      <Text>{formatIDR(subtotal)}</Text>
                    </Flex>

                    <Flex justify="space-between" w="full">
                      <Text>Tax (10%)</Text>
                      <Text>{formatIDR(tax)}</Text>
                    </Flex>

                    <Separator variant={"solid"} orientation={"horizontal"} size={"md"} h={2} colorPalette={"black"} />

                    <Flex justify="space-between" w="full" fontWeight="bold" fontSize="lg">
                      <Text>Total</Text>
                      <Text color="blue.400">{formatIDR(total)}</Text>
                    </Flex>
                  </VStack>

                  {/* Section buat CO */}
                  <Flex
                    flexDir={"column"}
                    gap={3}
                    py={2}
                  >
                    <Button 
                      w="full" 
                      bg="blue.400" 
                      size="md" 
                      fontWeight={"bold"}
                    >
                      Proceed to Checkout
                    </Button>
                    <Button 
                      w="full" 
                      variant="outline" 
                      size={"md"}
                      fontWeight={"bold"}
                    >
                      Continue Shopping
                    </Button>
                  </Flex>

                </Flex>
              </Flex>
            </Flex>
          </Grid>
        )}
      </Container>
    </Box>
  )
}