import type { CheckoutItemProps, CheckoutProps } from "@/interfaces/product/product";
import { getCheckoutDetail } from "@/service/checkoutService";
import { formatDate, formatIDR, getStatusColor, toSentenceCase } from "@/utils/utils"
import { Box, Flex, Separator, Text, VStack } from "@chakra-ui/react"
import { useEffect, useState } from "react";
import { CheckoutItemComponent } from "./CheckoutItemComponent";
import { useNavigate } from "react-router";

interface CheckoutItemComponentProps {
  checkoutId: string;
}

export const CheckoutItem = ({ checkoutId }: CheckoutItemComponentProps) => {

    const nav = useNavigate();

    const [checkoutDetails, setCheckoutDetails] = useState<CheckoutProps>()
    const [checkoutItems, setCheckoutItems] = useState<CheckoutItemProps[]>([])
    const [totalPrice, setTotalPrice] = useState(0)

    useEffect(()=> {
        
        const fetchCheckoutItem = async () => {
            if(checkoutId){
                const res = await getCheckoutDetail(checkoutId);
                setCheckoutDetails(res)

                const items = res.items || [];
                setCheckoutItems(items)

                const total = items.reduce((sum: number, item: CheckoutItemProps) => {
                    return sum + (item.price * item.quantity);
                }, 0);
                
                setTotalPrice(total);
            }
        }

        fetchCheckoutItem();
    }, [checkoutId])

    const redirectToOrderDetail = () => {
        nav(`/orders/${checkoutId}`)
    }

    return(
        <VStack 
            gap={4} 
            align="stretch" 
            mb={2}
            onClick={redirectToOrderDetail}
        >
            <Box
                bg="white"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="lg"
                p={6}
                transition="all 0.2s"
                _hover={{ 
                    borderColor: "blue.300",
                    boxShadow: "md"
                }}
            >
                <Flex justify="space-between" mb={4}>
                    <VStack align="start" gap={1}>

                        <Text fontWeight="bold" fontSize="lg">
                            {`Order #${checkoutDetails?.id}`}
                        </Text>

                        <Text fontSize="sm" color="gray.600">
                            {formatDate(checkoutDetails?.createdAt)}
                        </Text>
                        
                    </VStack>

                    <Flex
                        fontWeight={"bold"}
                        alignItems={"center"}
                        justifyContent={"center"}
                    >
                        <Text
                            bg={getStatusColor(checkoutDetails?.status ?? "")}
                            px={3}
                            py={1}
                            borderRadius="full"
                            fontSize={"sm"}
                            color={"white"}
                        >
                            {toSentenceCase(checkoutDetails?.status ?? "")}
                        </Text>
                    </Flex>
                </Flex>

                <Separator mb={4} />

                <VStack align="start" gap={2} mb={4}>
                    {checkoutItems?.map((item) => (
                    <CheckoutItemComponent key={item.productId} {...item}/>
                    ))}
                </VStack>

                <Flex justify="space-between" align="center">
                    <Text fontWeight="bold" fontSize="xl" color="blue.500">
                    {formatIDR(totalPrice)}
                    </Text>
                </Flex>
            </Box>
        </VStack>
        
    )

}