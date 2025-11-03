import { Button, Flex, Input, Text, Textarea } from "@chakra-ui/react"
import { CustomFileUpload } from "../CustomFileUpload"
import { useState } from "react";
import { AddProduct } from "@/service/productService";
import { toaster } from "../ui/toaster";


export const AddProductForm = ({onSuccess}:{onSuccess?: () => void}) =>{

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState<File | null>(null);
    const [errMessage, setErrMessage] = useState("");
    const [uploadResetKey, setUploadResetKey] = useState<number>(0);

    const reset = () => {
        setName("")
        setDescription("")
        setPrice(0)
        setImage(null)
        setUploadResetKey(prev => prev + 1);
    }

    const validateForm = () => {
        if(name === ""){
            setErrMessage("Product name can't be empty")
            return false
        }
        if(description === ""){
            setErrMessage("Product description can't be empty")
            return false
        }
        if(price === 0 || price === null){
            setErrMessage("Product price can't be empty")
            return false
        }
        if (image === null){
            setErrMessage("Product image must be selected")
            return false
        }
        setErrMessage("")
        return true
    }

    const submitProduct = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return;

        const formData = new FormData()
        formData.append("name", name)
        formData.append("description", description)
        formData.append("price", String(price))
        if (image) {
            formData.append("image", image)
        }

        try{
            await AddProduct(formData);

            toaster.create({
                title: "Product added successful",
                type: "success"
            })

            reset();
            onSuccess?.()
        }
        catch(e){
            console.log(e)
        }
    }

    return (
        <Flex
            className="relative"
            w={"full"}
            outlineWidth={0}
            outlineStyle={"none"}
            borderRadius={4}
            backgroundColor={"white"}
            flexDir={"column"}
        >

            <Flex w={"full"} justifyContent={"center"}>Add Product Form</Flex>

            <form onSubmit={submitProduct}>

                <Flex
                    w={"full"}
                    h={"fit-content"}
                    flexDir={"column"}
                    px={10}
                >
                    <Flex 
                        w={"full"}
                        h={"fit-content"}
                        flexDir={"column"}
                        justifyContent={"center"}
                        alignItems={"center"}
                    >
                        <Flex
                            flexDir={"column"}
                            w={"full"}
                        >
                            <Text fontSize={"sm"}> Product Name </Text>
                            <Input
                                placeholder="Input product name"
                                w={"full"}
                                border={"0.5px solid"}
                                borderColor={"blue.400"}
                                borderRadius={6}
                                _focus={{borderColor:"blue.400", borderWidth:2}}
                                onChange={(e) => {setName(e.target.value)}}
                            >
                            </Input>
                        </Flex>
                    </Flex>

                    <Flex 
                        w={"full"}
                        h={"fit-content"}
                        flexDir={"column"}
                        justifyContent={"center"}
                        alignItems={"center"}
                    >
                        <Flex
                            flexDir={"column"}
                            w={"full"}
                        >
                            <Text fontSize={"sm"}> Product Description </Text>
                            <Textarea
                                border={"1px solid"}
                                borderColor={"blue.400"}
                                backgroundColor={"transparent"}
                                className="py-4"
                                placeholder="Input description" 
                                rows={3}
                                _focus={{borderColor:"blue.400", borderWidth:2}}
                                onChange={(e) => {setDescription(e.target.value)}}
                            />
                        </Flex>
                    </Flex>

                    <Flex 
                        w={"full"}
                        h={"fit-content"}
                        flexDir={"column"}
                        justifyContent={"center"}
                        alignItems={"center"}
                    >
                        <Flex
                            flexDir={"column"}
                            w={"full"}
                        >
                            <Text fontSize={"sm"}> Product Price </Text>
                            <Input
                                placeholder="Input product price name"
                                w={"full"}
                                border={"0.5px solid"}
                                borderColor={"blue.400"}
                                borderRadius={6}
                                type={"number"}
                                _focus={{borderColor:"blue.400", borderWidth:2}}
                                onChange={(e) => {setPrice(Number(e.target.value))}}
                            >
                            </Input>
                        </Flex>
                    </Flex>

                    <Flex 
                        w={"full"}
                        h={"fit-content"}
                        flexDir={"column"}
                        justifyContent={"center"}
                        alignItems={"center"}
                    >
                        <Flex
                            flexDir={"column"}
                            w={"full"}
                        >
                            <Text fontSize={"sm"}> Product Image </Text>
                            <CustomFileUpload 
                                single={true}
                                onFileChange={(e) => setImage(e[0])}
                                resetKey={uploadResetKey}
                            />
                        </Flex>
                    </Flex>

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

                    <Button
                        type="submit"
                        marginTop={5}
                        bg={"blue.400"}
                        fontWeight={"bold"}
                        _hover={{bg: "blue.200"}}
                    >
                        Add Product
                    </Button>

                </Flex>

            </form>
        </Flex>
    )
}