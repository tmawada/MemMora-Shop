import { useEffect, useState } from "react"
import {
  Box,
  Container,
  Heading,
  Grid,
  Image,
  Button,
  HStack,
  VStack,
  Text,
  Input,
  IconButton,
  Flex,
  Span,
} from "@chakra-ui/react"
import { useParams } from "react-router"
import { LuArrowLeft, LuHeart } from "react-icons/lu"
import type { ProductResponse } from "@/interfaces/product/product"
import { GetProductDetail } from "@/service/productService"
import { formatIDR } from "@/utils/utils"
import { useAuth } from "@/context/AuthContext"
import { toaster } from "@/components/ui/toaster"
import { CustomAccordion } from "@/components/CustomAccordion"

export default function ProductDetailPage() {
  
    const params = useParams<{ id: string  }>()

    const [quantity, setQuantity] = useState(1)

    const [product, setProduct] = useState<ProductResponse>(); 

    const handleAddToCart = () => {

    }

    useEffect(()=> {
        const fetchProductDetail = async () =>{
            const res = await GetProductDetail(params.id)
            setProduct(res);
        }

        fetchProductDetail();
    }, [])

    const {userId} = useAuth();

    const addToCart = async () => {

        const body = {
            userId: userId,
            productId: product?.id,
            quantity: quantity
        }

        try{
            const res = await createCart(body)
            console.log("Res create cart: ", res)

            toaster.create({
                title: "Product added to cart",
                type: "success"
            })

            return res;
        }
        catch(e){
            return new Error(e)
        }

    }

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

                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={8}>

                    {/* Product Image */}
                    <Box 
                        bg="gray.100" 
                        rounded="lg" 
                        overflow="hidden" 
                        h={{ base: "300px", md: "500px" }} 
                        border={"1px solid"}
                        borderColor={"gray.200"}
                    >
                        <Image src={`http://localhost:3000/${product?.imgUrl}`} alt={"asdad"} w="full" h="full" objectFit="cover" />
                    </Box>

                    {/* Product Details */}
                    <VStack align="start">
                        <Box>
                            <Text fontSize={"sm"} mb={2}> {product?.category} </Text>

                            <Heading size="2xl" mb={4} color={"black"}>
                                {product?.name}
                            </Heading>

                            {/* Rating */}
                            <HStack mb={6}>
                                <Text fontSize="md"> <Span color={"yellow.500"}>★</Span> {"4.9"}</Text>
                                <Text color="gray.600">({100} reviews)</Text>
                            </HStack>

                            {/* Price */}
                            <Heading size="2xl" color="blue.400" mb={6}>
                                {formatIDR(product?.price)}
                            </Heading>

                            {/* Description */}
                            <Text color="gray.700" lineHeight="relaxed" mb={6}>
                                {product?.description}
                            </Text>
                        </Box>

                        {/* Quantity Selector */}
                        <HStack w="full">
                            <Text fontWeight="medium">Quantity:</Text>
                            <HStack 
                                border="1px solid" 
                                borderColor="gray.300" 
                                rounded="md"
                            >
                                <Button size="sm" variant="ghost" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                −
                                </Button>

                                <Input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                                    w="60px"
                                    textAlign="center"
                                    border="none"
                                    min="1"
                                />
                                
                                <Button size="sm" variant="ghost" onClick={() => setQuantity(quantity + 1)}>
                                +
                                </Button>
                            </HStack>
                        </HStack>

                        {/* Action Buttons */}
                        <HStack w="full" mt={5}>

                            <Button
                                flex={1}
                                bg="blue.400"
                                fontWeight={"bold"}
                                size="lg"
                                onClick={addToCart}
                            >
                                Add to Cart
                            </Button>
                        </HStack>

                        {/* Specifications */}
                        <Flex 
                            flexDir={"column"} 
                            w="full" 
                            border={"1px solid"}
                            borderColor={"gray.200"}
                            borderRadius={6}
                            px={4}
                            py={4}
                            mt={2}
                        >
                            <CustomAccordion
                                title="Specifications"
                                children={(
                                    <VStack align="stretch">
                                    {Object.entries(product?.specifications ?? {}).map(([key, value]) => (
                                        <Flex key={key} justify="space-between" pb={2} borderBottom="1px solid" borderColor="gray.400">
                                            <Text fontSize={"md"} color="gray.500">{key}</Text>
                                            <Text fontSize={"md"} fontWeight="medium">
                                                {Array.isArray(value) ? value.join(", ") : value}
                                            </Text>
                                        </Flex>
                                    ))}
                                    </VStack>
                                )}
                            />
                        </Flex>
                    </VStack>
                </Grid>
            </Container>
        </Box>
    )
}
