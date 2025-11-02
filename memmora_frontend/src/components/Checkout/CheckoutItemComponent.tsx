import type { CheckoutItemProps } from "@/interfaces/product/product"
import { Flex, Image, Text } from "@chakra-ui/react"
import { formatIDR } from "@/utils/utils"

export const CheckoutItemComponent = ({ name, price, quantity, imgUrl }: CheckoutItemProps) => {

    return(
        <Flex
            w="full"
            justify="space-between"
            align="center"
            py={3}
            borderBottom="1px solid"
            borderColor="gray.200"
            gap={4}
        >

            <Flex
                flexShrink={0}
                w="80px"
                h="80px"
                borderRadius="md"
                overflow="hidden"
                border="1px solid"
                borderColor="gray.200"
            >
                <Image
                    src={`http://localhost:3000/${imgUrl}`}
                    alt={name}
                    objectFit="cover"
                    w="full"
                    h="full"
                />
            </Flex>

            <Flex
                flex={1}
                flexDir="column"
                gap={1}
            >
                <Text
                    fontWeight="medium"
                    fontSize="md"
                    color="gray.800"
                >
                    {name}
                </Text>
                <Text
                    fontSize="sm"
                    color="gray.600"
                >
                    Quantity: {quantity}
                </Text>
            </Flex>

            <Text
                fontWeight="semibold"
                fontSize="lg"
                color="blue.500"
                flexShrink={0}
            >
                {formatIDR(price)}
            </Text>
        </Flex>
    )
}