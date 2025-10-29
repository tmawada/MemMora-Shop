import type { ProductProps } from "@/interfaces/product/product"
import { Flex, Span, Text } from "@chakra-ui/react"
import { useContext } from "react"

export const ProductItem = ({id, name, description, imgUrl, price}: ProductProps) => {
    
    return(
        <Flex
            flexDir={"column"}
            w={"200px"}
            h={"300px"}
            border={"1px solid"}
            borderColor={"gray.400"}
            borderRadius={4}
            px={4}
            py={2}
            gap={2}
            _hover={{borderColor:"blue.200", borderWidth:2}}
        >

            {/* Foto */}
            <Flex
                h={"2/3"}
                border={"1px solid"}
                borderColor={"blackAlpha.400"}
                borderRadius={6}
            >
                <img src={`http://localhost:3000/${imgUrl}`} alt="Foto barang" />
            </Flex>

            {/* Item name */}
            <Flex
                h={".5/3"}
                w={"full"}
                alignItems={"start"}
                >
                <Text 
                    fontWeight={"bold"}
                    overflowWrap={"break-word"}
                    whiteSpace={"normal"}
                >
                    {(`${name}`.slice(0, 30) + "...")}
                </Text>
            </Flex>

            {/* Price */}
            <Flex
                h={".5/3"}
                w={"full"}
                justifyContent={"space-between"}
                alignItems={"center"}
            >
                <Text fontWeight={"bold"} fontSize={"sm"} color={"blue.100"}>Rp {price}</Text>
                <Text fontSize={"xs"}> <Span fontWeight={"bold"}>100</Span> Terjual</Text>
            </Flex>

        </Flex>
    )

}