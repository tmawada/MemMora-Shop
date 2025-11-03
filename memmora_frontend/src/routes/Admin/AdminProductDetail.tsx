import { Box, Container, Heading, Button, Flex, Text, Input, Textarea, VStack, HStack, IconButton, Badge, Grid, Separator } from "@chakra-ui/react"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import { GetProductDetail, UpdateProduct } from "@/service/productService"
import type { ProductProps } from "@/interfaces/product/product"
import { LuArrowLeft, LuPlus, LuTrash } from "react-icons/lu"
import { toaster } from "@/components/ui/toaster"
import { CustomSelect } from "@/components/CustomSelect"
import { CustomFileUpload } from "@/components/CustomFileUpload"

interface Spec {
  id: string
  key: string
  value: string
}

export const AdminProductDetail = () => {
  const { productId } = useParams()
  const nav = useNavigate()

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [initialFiles, setInitialFiles] = useState<File[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [fileResetKey, setFileResetKey] = useState(0)
  const [specs, setSpecs] = useState<Spec[]>([{ id: "1", key: "", value: "" }])

  const CATEGORIES = [
    {value: "" , label: "Select a category"},
    {value: "CPU" , label: "CPU / Processor"},
    {value: "GPU" , label: "GPU / Graphics Card"},
    {value: "RAM" , label: "RAM / Memory"},
    {value: "Storage" , label: "Storage / SSD"},
    {value: "Motherboard" , label: "Motherboard"},
    {value: "PSU" , label: "Power Supply"},
    {value: "Cooling" , label: "Cooling System"},
    {value: "Case" , label: "PC Case"},
  ]

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) return

      try {
        const data: ProductProps = await GetProductDetail(productId)
        
        setName(data.name || "")
        setPrice(data.price?.toString() || "")
        setCategory(data.category || "")
        setDescription(data.description || "")
        
        if (data.specifications) {
          const specsArray = Object.entries(data.specifications).map(([key, value], index) => ({
            id: `${index + 1}`,
            key,
            value
          }))
          setSpecs(specsArray.length > 0 ? specsArray : [{ id: "1", key: "", value: "" }])
        }
        
        if (data.imgUrl) {
          const imageUrl = `${import.meta.env.VITE_API_BASE_URL}/${data.imgUrl}`
          try {
            const response = await fetch(imageUrl)
            const blob = await response.blob()
            const imgUrl = String(data.imgUrl)
            const fileName = imgUrl.split('/').pop() || 'product-image.jpg'
            const file = new File([blob], fileName, { type: blob.type })
            setInitialFiles([file])
            setFileResetKey(Date.now())
          } 
          catch (e) {
            console.error("Failed to fetch image:", e)
          }
        }
      } catch (e) {
        console.error("Failed to fetch product:", e)
        toaster.create({
          title: "Failed to load product",
          type: "error"
        })
      }
    }

    fetchProduct()
  }, [productId])

  const handleSpecChange = (id: string, field: "key" | "value", value: string) => {
    setSpecs((prev) => prev.map((spec) => (spec.id === id ? { ...spec, [field]: value } : spec)))
  }

  const addSpec = () => {
    const newId = Date.now().toString()
    setSpecs((prev) => [...prev, { id: newId, key: "", value: "" }])
  }

  const removeSpec = (id: string) => {
    if (specs.length > 1) {
      setSpecs((prev) => prev.filter((spec) => spec.id !== id))
    } else {
      toaster.create({
        title: "Error",
        type: "error",
        description: "You must have at least one spec",
      })
    }
  }

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !price || !category) {
      toaster.create({
        title: "Please fill in all required fields",
        type: "error"
      })
      return
    }

    if (Number(price) <= 0) {
      toaster.create({
        title: "Price must be positive",
        type: "error"
      })
      return
    }

    if (specs.some(spec => !spec.key.trim() || !spec.value.trim())) {
      toaster.create({
        title: "All specifications must have both name and value",
        type: "error"
      })
      return
    }

    if (selectedFiles.length === 0 && initialFiles.length === 0) {
      toaster.create({
        title: "Product image is required",
        type: "error"
      })
      return
    }

    try {
      
      const specsObj = specs.reduce((acc, curr) => {
        acc[curr.key] = curr.value
        return acc
      }, {} as Record<string, string>)

      const formData = new FormData()
      formData.append("name", name)
      formData.append("price", price)
      formData.append("category", category)
      formData.append("description", description)
      formData.append("specifications", JSON.stringify(specsObj))
      
      const fileToUpload = selectedFiles.length > 0 ? selectedFiles[0] : initialFiles[0]
      if (fileToUpload) {
        formData.append("image", fileToUpload)
      }

      await UpdateProduct(productId!, formData)

      toaster.create({
        title: "Product updated successfully",
        type: "success"
      })

      setTimeout(() => {
        nav("/admin/products")
      }, 1000)

    } 
    catch (e) {
      console.error("Failed to update product:", e)
      toaster.create({
        title: "Failed to update product",
        type: "error"
      })
    } 
  }

  const handleCancel = () => {
    nav("/admin/products")
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="5xl" py={8}>
        {/* Back Button */}
        <a href="/admin/products">
          <Flex
            color="blue.400"
            _hover={{ textDecoration: "underline" }}
            mb={8}
            gap={2}
            align="center"
          >
            <LuArrowLeft size={16} />
            <Text fontSize="sm">Back to Products</Text>
          </Flex>
        </a>

        {/* Header */}
        <Heading size="2xl" color="black" mb={8}>
          Edit Product
        </Heading>

        {/* Form */}
        <form onSubmit={handleUpdateProduct}>
          <Flex
            flexDir="column"
            bg="white"
            borderRadius="lg"
            border="1px solid"
            borderColor="gray.200"
            p={8}
          >
            <VStack align="stretch" gap={6}>

              <Flex flexDir="column" gap={2}>
                <Text fontWeight="semibold" fontSize="sm">
                  Product Name <Text as="span" color="red.500">*</Text>
                </Text>
                <Input
                  placeholder="Enter product name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Flex>

              <Flex direction="column" gap="2">
                <Text fontWeight="medium">Price (IDR)</Text>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter product price"
                />
              </Flex>              
              
              <Flex flexDir="column" gap={2}>
                <Text fontWeight="semibold" fontSize="sm">
                  Category <Text as="span" color="red.500">*</Text>
                </Text>
                <CustomSelect
                  options={CATEGORIES}
                  value={category}
                  onValueChange={setCategory}
                  placeholder="Select category"
                />
              </Flex>

              <Flex flexDir="column" gap={2}>
                <Text fontWeight="semibold" fontSize="sm">
                  Product Image
                </Text>
                <CustomFileUpload
                  onFileChange={(files) => {
                    setSelectedFiles(files)
                  }}
                  acceptedFileTypes={[".png", ".jpg", ".jpeg", ".webp"]}
                  single={true}
                  resetKey={fileResetKey}
                  initialFiles={initialFiles}
                />
              </Flex>

              <Flex flexDir="column" gap={2}>
                <Text fontWeight="semibold" fontSize="sm">
                  Description
                </Text>
                <Textarea
                  placeholder="Enter product description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                />
              </Flex>

              {/* Specs */}
              <Box w="full">
                <HStack justify="space-between" mb={4}>
                  <Heading size="md">Specifications</Heading>
                  <Badge colorScheme="blue">{specs.length} specs</Badge>
                </HStack>
                <Separator orientation={"horizontal"} />
                <VStack align="stretch" mt={6}>
                  {specs.map((spec, index) => (
                    <Box key={spec.id} p={4} borderWidth={1} borderColor="gray.200" borderRadius="lg" bg="gray.50">
                      <HStack mb={3}>
                        <Text fontWeight="semibold" color="gray.600">
                          Spec {index + 1}
                        </Text>
                        {specs.length > 1 && (
                          <IconButton
                            aria-label="Remove spec"
                            size="sm"
                            colorScheme="red"
                            variant="ghost"
                            onClick={() => removeSpec(spec.id)}
                          >
                            <LuTrash/>
                          </IconButton>
                        )}
                      </HStack>
                      <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                        <Flex direction="column">
                          <Text fontSize="sm" fontWeight="semibold" mb={2}>
                            Specification Name
                          </Text>
                          <Input
                            value={spec.key}
                            onChange={(e) => handleSpecChange(spec.id, "key", e.target.value)}
                            placeholder="e.g., Cores, Memory, Speed"
                            size="md"
                            borderColor="blue.200"
                            _focus={{ borderColor: "blue.400" }}
                          />
                        </Flex>
                        <Flex direction="column">
                          <Text fontSize="sm" fontWeight="semibold" mb={2}>
                            Specification Value
                          </Text>
                          <Input
                            value={spec.value}
                            onChange={(e) => handleSpecChange(spec.id, "value", e.target.value)}
                            placeholder="e.g., 24 cores, 32GB, 5.8GHz"
                            size="md"
                            borderColor="blue.200"
                            _focus={{ borderColor: "blue.400" }}
                          />
                        </Flex>
                      </Grid>
                    </Box>
                  ))}
                </VStack>
                <IconButton
                  onClick={addSpec}
                  bg={"white"}
                  border={"1px solid"}
                  borderColor={"gray.300"}
                  colorScheme="blue"
                  w="full"
                  size="lg"
                  mt={4}
                >
                  <LuPlus color="black"/>
                </IconButton>
              </Box>

              <Flex gap={4} justify="flex-end" mt={4}>
                <Button
                  variant="outline"
                  colorScheme="gray"
                  onClick={handleCancel}
                >
                  Cancel
                </Button>

                <Button
                  bg="blue.400"
                  color="white"
                  fontWeight="bold"
                  _hover={{ bg: "blue.500" }}
                  type="submit"
                >
                  Update Product
                </Button>
              </Flex>
            </VStack>
          </Flex>
        </form>
      </Container>
    </Box>
  )
}