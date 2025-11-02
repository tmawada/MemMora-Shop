import { Box, Container, Heading, Button, Flex, Text, Input } from "@chakra-ui/react"
import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { DeleteProduct, GetAllProducts } from "@/service/productService"
import type { ProductProps } from "@/interfaces/product/product"
import { LuArrowLeft, LuSearch } from "react-icons/lu"
import { toaster } from "@/components/ui/toaster"
import { AdminProductItem } from "@/components/Admin/AdminProductItem"

export const AdminProductsPage = () => {
  const [products, setProducts] = useState<ProductProps[]>([])
  const [filteredProducts, setFilteredProducts] = useState<ProductProps[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const nav = useNavigate()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await GetAllProducts()
        setProducts(res.data)
        setFilteredProducts(res.data)
        console.log(res.data)
      } catch (e) {
        console.error("Failed to fetch products:", e)
        toaster.create({
          title: "Failed to load products",
          type: "error"
        })
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    if (searchQuery) {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredProducts(filtered)
    } else {
      setFilteredProducts(products)
    }
  }, [searchQuery, products])

  const handleEdit = (productId: string) => {
    
    nav(`/admin/products/${productId}`)
  }

  const handleDelete = async (productId: string) => {
    try{
      await DeleteProduct(productId);

      toaster.create({
        title: "Delete product successful",
        type: "success"
      })

    }
    catch(e){
      console.log(e)
      toaster.create({
        title: "Delete product failed",
        type: "error"
      })
      throw e
    }
    console.log("Delete product:", productId)
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="7xl" py={8}>
        
        <a href="/admin/dashboard">
          <Flex
            color="blue.400"
            _hover={{ textDecoration: "underline" }}
            mb={8}
            gap={2}
            align="center"
          >
            <LuArrowLeft size={16} />
            <Text fontSize="sm">Back to Dashboard</Text>
          </Flex>
        </a>

        <Flex justify="space-between" align="center" mb={8}>
          <Flex flexDir="column">
            <Heading size="2xl" color="black">
              Product Management
            </Heading>
            <Text color="gray.600" mt={2}>
              Total: {filteredProducts.length} products
            </Text>
          </Flex>
          <Button
            bg="blue.400"
            color="white"
            fontWeight="bold"
            _hover={{ bg: "blue.500" }}
            onClick={() => nav("/admin/add-product")}
          >
            Add New Product
          </Button>
        </Flex>

        <Flex mb={6} position="relative">
          <Input
            placeholder="Search by product name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            bg="white"
            pl={10}
          />
          <Flex
            position="absolute"
            left={3}
            top="50%"
            transform="translateY(-50%)"
            color="gray.400"
          >
            <LuSearch size={20} />
          </Flex>
        </Flex>

        <Flex
          flexDir="column"
          bg="white"
          borderRadius="lg"
          border="1px solid"
          borderColor="gray.200"
          p={6}
        >
          <Flex flexDir="column" gap={4}>
            {filteredProducts.length === 0 ? (
              <Flex p={12} justify="center" align="center" flexDir="column">
                <Text color="gray.600" fontSize="lg" mb={2}>
                  No products found
                </Text>
                <Text color="gray.500" fontSize="sm">
                  {searchQuery
                    ? "Try adjusting your search"
                    : "Add your first product to get started"}
                </Text>
              </Flex>
            ) : (
              filteredProducts.map((product) => (
                <AdminProductItem
                  key={product.id}
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            )}
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}