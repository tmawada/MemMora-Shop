import { ProductItem } from "@/components/Shop/ProductItem"
import type { ProductProps } from "@/interfaces/product/product"
import { GetAllProducts } from "@/service/productService"
import { Box, Container, Flex, Grid, Heading, Text, Button } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"

export const ProductListPage = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const [products, setProducts] = useState<ProductProps[]>([])
    const [filteredProducts, setFilteredProducts] = useState<ProductProps[]>([])
    const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "")
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "")

    const CATEGORIES = ["All", "CPU", "GPU", "RAM", "SSD", "Motherboards", "Power Supplies", "Cooling", "Cases"]

    useEffect(() => {
        const getProducts = async () => {
            const res = await GetAllProducts()
            setProducts(res.data)
        }
        getProducts()
    }, [])

    useEffect(() => {

        const search = searchParams.get("search") || ""
        const category = searchParams.get("category") || ""
        
        setSearchQuery(search)
        setSelectedCategory(category)
    }, [searchParams])

    useEffect(() => {
        let result = [...products]

        if (selectedCategory && selectedCategory !== "All") {
            result = result.filter(product => 
                product.category.toLowerCase() === selectedCategory.toLowerCase()
            )
        }

        if (searchQuery.trim()) {
            result = result.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(searchQuery.toLowerCase())
            )
        }

        setFilteredProducts(result)
    }, [products, searchQuery, selectedCategory])

    const handleCategoryClick = (category: string) => {
        const newCategory = category === "All" ? "" : category
        setSelectedCategory(newCategory)
        
        const params = new URLSearchParams(searchParams)
        if (newCategory) {
            params.set("category", newCategory)
        } else {
            params.delete("category")
        }
        setSearchParams(params)
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSearchQuery(value)
        
        const params = new URLSearchParams(searchParams)
        if (value.trim()) {
            params.set("search", value)
        } else {
            params.delete("search")
        }
        setSearchParams(params)
    }

    const clearFilters = () => {
        setSearchQuery("")
        setSelectedCategory("")
        setSearchParams({})
    }

    return (
        <Box minH="100vh" bg="gray.50">
            <Container maxW="7xl" py={{ base: 6, md: 8 }}>

                <Flex 
                    flexDir="column" 
                    gap={{ base: 4, md: 6 }}
                    mb={{ base: 6, md: 8 }}
                >
                    <Heading size={{ base: "xl", md: "2xl" }} color="black">
                        Products
                    </Heading>


                    <Box>
                        <Text fontWeight="semibold" mb={3} fontSize={{ base: "sm", md: "md" }}>
                            Filter by Category
                        </Text>
                        <Flex 
                            gap={{ base: 2, md: 3 }}
                            flexWrap="wrap"
                        >
                            {CATEGORIES.map((category) => (
                                <Button
                                    key={category}
                                    size={{ base: "sm", md: "md" }}
                                    variant={
                                        (category === "All" && !selectedCategory) || 
                                        selectedCategory === category
                                            ? "solid"
                                            : "outline"
                                    }
                                    bg={
                                        (category === "All" && !selectedCategory) || 
                                        selectedCategory === category
                                            ? "blue.400"
                                            : "white"
                                    }
                                    color={
                                        (category === "All" && !selectedCategory) || 
                                        selectedCategory === category
                                            ? "white"
                                            : "gray.700"
                                    }
                                    _hover={{
                                        bg: (category === "All" && !selectedCategory) || 
                                            selectedCategory === category
                                                ? "blue.500"
                                                : "gray.100"
                                    }}
                                    onClick={() => handleCategoryClick(category)}
                                >
                                    {category}
                                </Button>
                            ))}
                        </Flex>
                    </Box>
                </Flex>

                <Flex justify="space-between" align="center" mb={6}>
                    <Text color="gray.600" fontSize={{ base: "sm", md: "md" }}>
                        {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                        {selectedCategory && ` in ${selectedCategory}`}
                        {searchQuery && ` for "${searchQuery}"`}
                    </Text>
                </Flex>

                {filteredProducts.length === 0 ? (
                    <Flex
                        flexDir="column"
                        align="center"
                        justify="center"
                        py={20}
                        gap={4}
                    >
                        <Text fontSize="xl" color="gray.600">
                            No products found
                        </Text>
                        <Text color="gray.500">
                            Try adjusting your filters or search query
                        </Text>
                        <Button
                            variant="outline"
                            onClick={clearFilters}
                            mt={4}
                        >
                            Clear Filters
                        </Button>
                    </Flex>
                ) : (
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
                        {filteredProducts.map((product) => (
                            <ProductItem key={product.id} {...product} />
                        ))}
                    </Grid>
                )}
            </Container>
        </Box>
    )
}
