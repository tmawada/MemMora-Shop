import { ProductItem } from "@/components/Shop/ProductItem"
import type { ProductProps } from "@/interfaces/product/product"
import { GetAllProducts } from "@/service/productService"
import { Flex, Grid, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const HomePage = () => {

    const [products, setProducts] = useState<ProductProps[]>([]);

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
            p={0}
            m={0}
            justifyContent={"center"}
            alignItems={"center"}
        >
            <Text> Ini Home Page</Text>
            <Grid
                templateColumns="repeat(5, 1fr)" gap="6"
            >
                {products.map((product) => (
                    <ProductItem key={product.id} {...product} />
                ))}
            </Grid>
            
            
        </Flex>
    )

}