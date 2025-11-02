import { ProductItem } from "@/components/Shop/ProductItem"
import type { ProductProps } from "@/interfaces/product/product"
import { GetAllProducts } from "@/service/productService"
import { Box, Container, Flex, Grid, Heading, Text, VStack } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import bgImage from "@/assets/bg.jpg"

export const HomePage = () => {

    const [products, setProducts] = useState<ProductProps[]>([]);
    const nav = useNavigate()

    const CATEGORIES = ["CPUs", "GPUs", "RAM", "SSDs", "Motherboards", "Power Supplies", "Cooling", "Cases"]

    useEffect(()=>{

        const getProducts= async () => {
            const res = await GetAllProducts()
            console.log(res.data)

            setProducts(res.data);
        }

        getProducts()
    },[])

    const handleCategoryClick = (category: string) => {
        
        const categoryMap: Record<string, string> = {
            "CPUs": "CPU",
            "GPUs": "GPU",
            "RAM": "RAM",
            "SSDs": "SSD",
            "Motherboards": "Motherboards",
            "Power Supplies": "Power Supplies",
            "Cooling": "Cooling",
            "Cases": "Cases"
        }
        
        const categoryValue = categoryMap[category] || category
        nav(`/products?category=${encodeURIComponent(categoryValue)}`)
    }

    return (
        <Flex 
            flexDir={"column"}
            w="full"
            justifyContent={"center"}
            alignItems={"center"}
        >
            <Box 
                w={"full"} 
                bg={"blue.400"} 
                color="white" 
                py={{ base: 8, md: 12 }} 
                px={{ base: 4, md: 0 }}
                position={"relative"}
                backgroundImage={`url(${bgImage})`}
                backgroundSize={"cover"}
                backgroundPosition="center"
                backgroundRepeat="no-repeat"
                minH={{ base: "40vh", md: "35vh" }}
            >
                <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    bg="rgba(21, 21, 21, 0.7)"
                    zIndex={0}
                />
                {/* <Container maxW="6xl">
                    <VStack align="start" >
                        <Heading size="3xl" textShadow="0 2px 4px rgba(0,0,0,0.1)">
                        High Quality Computer Components
                        </Heading>
                        <Text fontSize="xl" opacity={0.9}>
                        Find everything you need to build or upgrade your PC
                        </Text>

                    </VStack>
                </Container> */}
                <Container maxW="6xl" position="relative" zIndex={1}>
                    <VStack align="start" gap={{ base: 4, md: 6 }} maxW="800px">
                        <Heading 
                            size={{ base: "2xl", md: "3xl", lg: "4xl" }}
                            textShadow="0 2px 4px rgba(0,0,0,0.3)"
                            lineHeight="1.2"
                        >
                            Build Your Dream PC with Premium Components
                        </Heading>
                        <Text 
                            fontSize={{ base: "md", md: "lg", lg: "2xl" }}
                            opacity={0.95} 
                            lineHeight="1.6"
                        >
                            Discover top-tier hardware from trusted brands. Whether you're a gamer, 
                            content creator, or professional, we have everything you need to build 
                            or upgrade your perfect setup.
                        </Text>
                        <VStack align="start" gap={2} mt={{ base: 2, md: 4 }} display={{ base: "none", md: "flex" }}>
                            <Text fontSize={{ base: "md", lg: "lg" }} opacity={0.9}>
                                ✓ Latest CPUs, GPUs, and Components
                            </Text>
                            <Text fontSize={{ base: "md", lg: "lg" }} opacity={0.9}>
                                ✓ Competitive Prices & Fast Delivery
                            </Text>
                            <Text fontSize={{ base: "md", lg: "lg" }} opacity={0.9}>
                                ✓ Trusted by Tech Enthusiasts Worldwide
                            </Text>
                        </VStack>
                    </VStack>
                </Container>
            </Box>

            <Box w="full" bg="gray.100" py={{ base: 8, md: 12 }} px={4}>
                <Container maxW="6xl">
                <Heading size={{ base: "lg", md: "xl" }} mb={{ base: 6, md: 8 }}>
                    Shop by Category
                </Heading>

                <Grid templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }} gap={{ base: 3, md: 4 }}>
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
                            onClick={() => handleCategoryClick(category)}
                        >
                            <Flex 
                                w="full"
                                p={{ base: 4, md: 5 }}
                                justifyContent={"center"}
                                alignItems={"center"}
                            >
                                <Text fontWeight="semibold" fontSize={{ base: "sm", md: "md" }}>{category}</Text>
                            </Flex>
                        </Flex>
                    ))}
                </Grid>
                </Container>
            </Box>

            <Flex
                flexDir={"column"}      
                px={{ base: 4, md: 6, lg: 10 }}
                py={{ base: 6, md: 8 }}
                w={"full"}
                maxW="7xl"
                mx="auto"
            >
                <Text 
                    w={"full"}
                    fontWeight={"semibold"}
                    fontSize={{ base: "lg", md: "xl" }}
                    mb={{ base: 4, md: 5 }}
                >
                    Featured Products
                </Text>
                { products.length == 0 ?
                <Text w={"full"} h={"300px"} textAlign={"center"}>
                    There's no product right now
                </Text>
                :
                <Grid
                    templateColumns={{ 
                        base: "repeat(1, 1fr)",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(2, 1fr)",
                        lg: "repeat(3, 1fr)",
                        xl: "repeat(4, 1fr)"
                    }} 
                    gap={{ base: 4, md: 6 }}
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