import type { ProductProps } from "@/interfaces/product/product";
import { Box, Flex, HStack, IconButton, Image, Text } from "@chakra-ui/react";
import { LuShoppingCart } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { formatIDR } from "@/utils/utils";
import { useNavigate } from "react-router";
import { createCart } from "@/service/cartService";
import { useAuth } from "@/context/AuthContext";
import { toaster } from "../ui/toaster";

export const ProductItem = ({
  id,
  name,
  imgUrl,
  price,
  category,
  rating = 4.8,
  sold = 245,
}: ProductProps & { category?: string; rating?: number; sold?: number }) => {

    const nav = useNavigate();

    const {userId} = useAuth();

    const navigateProductDetail = () => {
        nav(`/product/${id}`)
    }

    const addToCart = async () => {

        const body = {
            userId: userId,
            productId: id,
            quantity: 1
        }

        try{
            const res = await createCart(body)
            // console.log("Res create cart: ", res)

            toaster.create({
                title: "Product added to cart",
                type: "success"
            })

            return res;
        }
        catch(e){
            console.error(e)
            return new Error(String(e))
        }

    }
    
  return (
    <Box
      w="340px"
      bg="white"
      borderRadius={6}
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.200"
      overflow="hidden"
      transition="all 0.2s"
      _hover={{ boxShadow: "lg", transform: "translateY(-4px)" }}
      mx={2}
      my={4}
      minH="320px"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
        <Box 
            position="relative"  
            h="200px" 
            py={2}
            onClick={navigateProductDetail}
        >
        <Image
            src={`http://localhost:3000/${imgUrl}`}
            alt={name}
            w="full"
            h="full"
            objectFit="cover"
            border={"1px solid"}
            borderColor={"gray.200"}
        />

        {/* <IconButton
            aria-label="Add to wishlist"
            position="absolute"
            top={3}
            right={3}
            bg="whiteAlpha.800"
            _hover={{ bg: "red.200" }}
            size="md"
            borderRadius="full"
            border={"1px solid gray"}
        >
            <LuHeart color="gray" size={20} />
        </IconButton> */}
      </Box>

      <Box p={6} flex="1">
            <Text 
                fontSize="sm" 
                color="gray.500" 
                mb={1} letterSpacing="wide"
                fontWeight={"semibold"}
            >
                {category}
            </Text>

            <Text 
                fontWeight="semibold" 
                fontSize="md" 
                color="gray.800"
                mb={2}
                transition={"ease-in-out .2s"}
                _hover={{color:"blue.400"}}
                onClick={navigateProductDetail}
                cursor={"pointer"}
            >
                {name}
            </Text>

            <HStack>
                <FaStar color="#FFD700" size={16} />
                <Text fontSize="sm" color="gray.700">
                    {rating}
                </Text>

                <Text fontSize="sm" color="gray.500">
                    ({sold} sold)
                </Text>
            </HStack>
      </Box>

      <Flex px={6} pb={6} justifyContent="space-between" alignItems={"center"}>
            <Text fontWeight={"semibold"} fontSize="xl" color="blue.400" mb={4}>
                {formatIDR(price)}
            </Text>

            <IconButton
                bg={"blue.400"}
                variant="solid"
                size="md"
                as="a"
                onClick={addToCart}
            >
                <LuShoppingCart />
            </IconButton>
        </Flex>
    </Box>
  );
};