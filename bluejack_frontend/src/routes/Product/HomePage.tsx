import { ProductItem } from "@/components/Shop/ProductItem"
import type { ProductProps } from "@/interfaces/product/product"
import { GetAllProducts } from "@/service/productService"
import { Box, Card, CardBody, Container, Flex, Grid, Heading, Text, VStack } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const HomePage = () => {

    const [products, setProducts] = useState<ProductProps[]>([]);

    const CATEGORIES = ["CPUs", "GPUs", "RAM", "SSDs", "Motherboards", "Power Supplies", "Cooling", "Cases"]

    useEffect(()=>{

        const getProducts= async () => {
            const res = await GetAllProducts()
            console.log(res.data)

            setProducts(res.data);
        }

        getProducts()
    },[])

    return (
        <Flex 
            flexDir={"column"}
            w="full"
            justifyContent={"center"}
            alignItems={"center"}
        >
            <Box w={"full"} bg={"blue.400"} color="white" py={12} >
                <Container maxW="6xl">
                <VStack align="start" >
                    <Heading size="3xl" textShadow="0 2px 4px rgba(0,0,0,0.1)">
                    Premium Computer Components
                    </Heading>
                    <Text fontSize="xl" opacity={0.9}>
                    Find everything you need to build or upgrade your PC
                    </Text>

                </VStack>
                </Container>
            </Box>

            <Box w="full" bg="gray.50" py={12} px={4}>
                <Container maxW="6xl">
                <Heading size="lg" mb={8}>
                    Shop by Category
                </Heading>

                <Grid templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }} gap={4}>
                    {CATEGORIES.map((category) => (
                        <Flex 
                            bg={"white"}
                            key={category} 
                            cursor="pointer" 
                            _hover={{ shadow: "lg" }} 
                            transition="all 0.2s"
                            border={"1px solid"}
                            borderColor={"gray.200"}
                            borderRadius={6}
                        >
                            <Flex 
                                w="full"
                                p={5} 
                                justifyContent={"center"}
                                alignItems={"center"}
                            >
                                <Text fontWeight="semibold">{category}</Text>
                            </Flex>
                        </Flex>
                    ))}
                </Grid>
                </Container>
            </Box>

            <Flex
                flexDir={"column"}      
                px={10}
                py={8}      
                // w={"full"}
            >
                <Text 
                    w={"full"}
                    fontWeight={"semibold"}
                    fontSize={"xl"}
                    mb={5}
                >
                    Featured Products
                </Text>
                { products.length == 0 ?
                <Text w={"full"} h={"300px"} textAlign={"center"}>
                    There's no product right now
                </Text>
                :
                <Grid
                    templateColumns="repeat(3, 1fr)" gap="6"
                >
                    {products.map((product) => (
                        <ProductItem key={product.id} {...product} />
                    ))}
                </Grid>
                }
            </Flex>
            
            
        </Flex>
    )

}