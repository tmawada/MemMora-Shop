import type { CheckoutItemProps, CheckoutProps } from "@/interfaces/product/product";
import { getCheckoutDetail } from "@/service/checkoutService";
import { formatIDR } from "@/utils/utils"
import { Badge, Box, Flex, Separator, Text, VStack } from "@chakra-ui/react"
import { useEffect, useState } from "react";

interface CheckoutItemComponentProps {
  checkoutId: string;
}

export const CheckoutItem = ({ checkoutId }: CheckoutItemComponentProps) => {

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

                const total = items.reduce((sum, item) => {
                    return sum + (item.price * item.quantity);
                }, 0);
                
                setTotalPrice(total);
                console.log("Total price:", total)

            }
        }

        fetchCheckoutItem();

    }, [checkoutId])

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case "delivered":
            return "green";
            case "processing":
            return "blue";
            case "cancelled":
            return "red";
            default:
            return "gray";
        }
    };

    return(
        <VStack 
            gap={4} 
            align="stretch" 
            mb={2}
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
                        {checkoutDetails?.id}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                        { new Date(checkoutDetails?.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "numeric",
                            day: "numeric"
                        }) }
                    </Text>
                    </VStack>
                    <Badge 
                        colorScheme={getStatusColor("status")}
                        fontSize="sm"
                        px={3}
                        py={1}
                        borderRadius="full"
                    >
                        {checkoutDetails?.status}
                    </Badge>
                </Flex>

                <Separator mb={4} />

                <VStack align="start" gap={2} mb={4}>
                    {checkoutItems?.map((item, index) => (
                    <Text key={index} color="gray.700">
                        • {item.name}
                    </Text>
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