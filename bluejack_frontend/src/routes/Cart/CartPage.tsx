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
import { getUserCart, removeProductFromCart, updateCartQuantity } from "@/service/cartService"
import { useAuth } from "@/context/AuthContext"
import { toaster } from "@/components/ui/toaster"
import { useDialog } from "@/hooks/useDialog"
import { CustomDialog } from "@/components/CustomDialog"
import { checkoutUserProducts } from "@/service/checkoutService"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItemProps[]>([])
  const [itemToRemove, setItemToRemove] = useState<string | null>(null)

  const removeDialog = useDialog();
  const checkoutDialog = useDialog();
  
  const { userId } = useAuth()

  const handleQuantityChange = async (id: string, newQuantity: number) => {

    const cartItem = cartItems.find(item => item.productId === id)
  
    let res;

    if (cartItem) {
      try {
        res = await updateCartQuantity({
          cartId: cartItem.cartId, 
          quantity: newQuantity
        })
        console.log(res.data.quantity)

      } 
      catch(e){
        if (e.status === 500){
          toaster.create({
            title: "Failed update product quantity",
            type: "error"
          })
        }
      }
    }

    setCartItems(items =>
      items.map(item =>
        item.productId === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const handleRemoveClick = (id: string) => {
    setItemToRemove(id)
    removeDialog.open()
  }

  const confirmRemove = async () => {
    if (!itemToRemove) return;

    const cartItem = cartItems.find(item => item.productId === itemToRemove)
  
    if (cartItem) {
      try {
        await removeProductFromCart(cartItem.cartId)

        setCartItems(items => items.filter(item => item.productId !== itemToRemove))

        toaster.create({
          title: "Product removed from cart",
          type: "success"
        })
      } 
      catch(e){
        toaster.create({
          title: "Failed to remove product from cart",
          type: "error"
        })
      }
    }

    removeDialog.close()
    setItemToRemove(null)
  }

  const cancelRemove = () => {
    removeDialog.close()
    setItemToRemove(null)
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

  const checkoutProducts = async () =>{
    try{
      await checkoutUserProducts(userId);
      
      toaster.create({
        title: "Checkout successful!",
        description: "Your order has been placed.",
        type: "success"
      })
      
      // Clear cart after successful checkout
      setCartItems([])
      checkoutDialog.close()
    }
    catch(e){
      console.log(e)
      toaster.create({
        title: "Checkout failed",
        description: "Please try again.",
        type: "error"
      })
      checkoutDialog.close()
    }
  }

  const handleCheckoutClick = () => {
    checkoutDialog.open()
  }

  const confirmCheckout = () => {
    checkoutProducts()
  }

  const cancelCheckout = () => {
    checkoutDialog.close()
  }

  return (
    <>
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
                    onRemove={handleRemoveClick}
                  />
                ))}
              </VStack>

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
                        onClick={handleCheckoutClick}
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
      
      {/* Modal buat conf del */}
      <CustomDialog
          isOpen={removeDialog.isOpen}
          onClose={cancelRemove}
      >
        <Flex flexDir="column" gap={4}>
          <Heading size="lg">Remove Item</Heading>
          <Text color="gray.600">
            Are you sure you want to remove <Text as="span" fontWeight="bold">{itemToRemove?.name}</Text> from your cart?
          </Text>
          <Flex gap={3} justify="flex-end" mt={4}>
            <Button 
              variant="outline" 
              onClick={cancelRemove}
            >
              Cancel
            </Button>
            <Button 
              bg="red.500" 
              color="white"
              _hover={{ bg: "red.600" }}
              onClick={confirmRemove}
            >
              Remove
            </Button>
          </Flex>
        </Flex>
      </CustomDialog>

      {/* Modal buat conf CO */}
      <CustomDialog
          isOpen={checkoutDialog.isOpen}
          onClose={cancelCheckout}
      >
        <Flex flexDir="column" gap={4}>
          <Heading size="lg">Confirm Checkout</Heading>
          <Text color="gray.600">
            Are you sure you want to proceed with checkout?
          </Text>
          <Box bg="gray.50" p={4} borderRadius="md" mt={2}>
            <VStack align="stretch" gap={2}>
              <Flex justify="space-between">
                <Text fontWeight="medium">Items:</Text>
                <Text>{cartItems.length} product{cartItems.length !== 1 ? 's' : ''}</Text>
              </Flex>
              <Flex justify="space-between">
                <Text fontWeight="medium">Subtotal:</Text>
                <Text>{formatIDR(subtotal)}</Text>
              </Flex>
              <Flex justify="space-between">
                <Text fontWeight="medium">Tax (10%):</Text>
                <Text>{formatIDR(tax)}</Text>
              </Flex>
              <Separator />
              <Flex justify="space-between" fontWeight="bold" fontSize="lg">
                <Text>Total:</Text>
                <Text color="blue.400">{formatIDR(total)}</Text>
              </Flex>
            </VStack>
          </Box>
          <Flex gap={3} justify="flex-end" mt={4}>
            <Button 
              variant="outline" 
              onClick={cancelCheckout}
            >
              Cancel
            </Button>
            <Button 
              bg="blue.400" 
              color="white"
              _hover={{ bg: "blue.500" }}
              onClick={confirmCheckout}
              fontWeight="bold"
            >
              Confirm Checkout
            </Button>
          </Flex>
        </Flex>
      </CustomDialog>
    </>
  )
}