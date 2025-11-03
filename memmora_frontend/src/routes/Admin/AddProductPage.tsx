import { useState } from "react"
import { Box, Button, Container, Grid, Heading, Input, Textarea, VStack, HStack, IconButton, Text, Badge, Flex, Separator } from "@chakra-ui/react"
import { toaster } from "@/components/ui/toaster"
import { LuPlus, LuTrash } from "react-icons/lu"
import { CustomSelect } from "@/components/CustomSelect"
import { CustomFileUpload } from "@/components/CustomFileUpload"
import { AddProduct } from "@/service/productService"
import { useNavigate } from "react-router"

interface Spec {
  id: string
  key: string
  value: string
}

export const AddProductPage = () => {

  const nav = useNavigate();

  const list_category = [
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

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("")
  const [image, setImage] = useState<File | null>(null);
  const [uploadResetKey, setUploadResetKey] = useState<number>(0);
  const [specs, setSpecs] = useState<Spec[]>([{ id: "1", key: "", value: "" }])
  
  const [errMessage, setErrMessage] = useState("");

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

  const reset = () => {
      setName("")
      setDescription("")
      setPrice(0)
      setImage(null)
      setUploadResetKey(prev => prev + 1);
      setSpecs([])
  }

  const validateForm = () => {
      if(name === ""){
          setErrMessage("Product name can't be empty")
          return false
      }
      if(price === 0 || price === null){
          setErrMessage("Product price must more than 0")
          return false
      }
      if(category === ""){
          setErrMessage("Category must be selected ")
          return false
      }
      if(description === ""){
          setErrMessage("Product description can't be empty")
          return false
      }
      if (image === null){
          setErrMessage("Product image must be selected")
          return false
      }
      if (specs.some(spec => !spec.key.trim() || !spec.value.trim())) {
          setErrMessage("All specifications must have both name and value")
          return false
      }
      setErrMessage("")
      return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()

      if (!validateForm()) return;

      const specsObj = specs.reduce<Record<string, string>>((acc, curr) => {
          acc[curr.key] = curr.value;
          return acc;
      }, {});

      const formData = new FormData()
      formData.append("name", name)
      formData.append("description", description)
      formData.append("price", String(price))
      if (image) {
          formData.append("image", image)
      }
      formData.append("category", category)
      formData.append("specifications", JSON.stringify(specsObj))

      // console.log("Specs: ", JSON.stringify(specsObj))

      // console.log("FormData: ", formData)

      try{
        const res = await AddProduct(formData);

          if (res instanceof Error || res.status !== (201) ) {
            toaster.create({
                title: "Error",
                type: "error",
                description: "Failed to add product"
            });
              return;
          }

          toaster.create({
              title: "Product added successful",
              type: "success"
          });

          reset();

          setTimeout(() => {
            nav("/admin/products")
          }, 500)
      }
      catch(e){
        toaster.create({
            title: "Error",
            type: "error",
            description: "Failed to add product"
        });
        console.log(e)
      }
  }

  return (
    <Container maxW="6xl" py={8}>
      <Flex 
        flexDir={"column"}
        justifyContent={"center"}
      >
        <Box mb={5}>
          <Heading size="lg" mb={2}>
            Add New Product
          </Heading>
          <Text color="gray.semibold">Fill in the product details below to add a new item to your store</Text>
        </Box>

        <Separator orientation={"horizontal"} />
        <form onSubmit={handleSubmit}>
          <Flex
            w={"full"}
            justifyContent={"center"}
          >
            <VStack w={"60%"} >

              <Flex flexDir={"column"} w="full"> 
                
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6} mt={6}>

                  <Flex direction="column">
                    <Text fontWeight="semibold" mb={2}> Product Name</Text>
                    <Input
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Intel Core i9-13900K"
                      borderColor="blue.200"
                      _focus={{ borderColor: "blue.400" }}
                    />
                  </Flex>

                  <Flex direction="column">
                    <Text fontWeight="semibold" mb={2}>Price (Rp)</Text>
                    <Input
                      name="price"
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      placeholder="0"
                      borderColor="blue.200"
                      _focus={{ borderColor: "blue.400" }}
                      min={0}
                    />
                  </Flex>
                </Grid>

                <Flex direction="column" mt={6}>
                  <Text fontWeight="semibold" mb={2}>Category</Text>
                  <CustomSelect
                    options={
                      list_category.map(r => ({ value: r.value, label: r.label }))
                    }
                    value={category}
                    onValueChange={(c) => setCategory(c)}
                  />
                </Flex>

                <Flex direction="column" mt={6}>
                  <Text fontWeight="semibold" mb={2}>Description</Text>
                  <Textarea
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter product description..."
                    minH="80px"
                    borderColor="blue.200"
                    _focus={{ borderColor: "blue.400" }}
                  />
                </Flex>
              </Flex>

              {/* Image Upload */}
              <Flex flexDir={"column"} w={"full"}>
                <Text fontSize="md" mb={4} fontWeight={"semibold"}>
                  Product Image
                </Text>
                <Separator orientation={"horizontal"} />
                <CustomFileUpload 
                    single={true}
                    onFileChange={(e) => setImage(e[0])}
                    resetKey={uploadResetKey}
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
                        <Text fontWeight="semibold" color="gray.semibold">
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

              <Text 
                  mt={5}
                  w={"full"}
                  textAlign={"center"}
                  color={"red"} 
                  fontSize={"sm"} 
                  fontWeight={"semibold"}
              >
                  {errMessage}
              </Text>

              {/* Submit Button */}
              <Flex w="full" justify="flex-end" gap={5} mt={5}>

                <Button 
                  variant="outline" 
                  size="lg"
                  fontSize={"md"}
                  fontWeight={"bold"}
                >
                  Cancel
                </Button>
                
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  px={8}
                  fontSize={"md"}
                  fontWeight={"bold"}
                  bg="blue.400"
                  _hover={{ bg: "blue.200" }}
                >
                  Add Product
                </Button>
              </Flex>
            </VStack>
          </Flex>
        </form>
      </Flex>
    </Container>
  )
}