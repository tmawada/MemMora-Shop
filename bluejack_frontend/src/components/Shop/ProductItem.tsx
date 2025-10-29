import type { ProductProps } from "@/interfaces/product/product";
import { Box, Button, Flex, HStack, IconButton, Image, Text, Badge } from "@chakra-ui/react";
import { LuHeart, LuShoppingCart } from "react-icons/lu";
import { FaStar } from "react-icons/fa";

export const ProductItem = ({
  id,
  name,
  description,
  imgUrl,
  price,
  category = "Product",
  rating = 4.8,
  sold = 245,
}: ProductProps & { category?: string; rating?: number; sold?: number }) => {
  return (
    <Box
      w="340px"
      bg="white"
      borderRadius={6}
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.200"
      overflow="hidden"
      transition="all 0.2s"
      _hover={{ boxShadow: "lg", transform: "translateY(-4px)" }}
      mx={2}
      my={4}
      minH="320px"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      <Box position="relative" h="200px" py={2}>
        <Image
            src={`http://localhost:3000/${imgUrl}`}
            alt={name}
            w="full"
            h="full"
            objectFit="cover"
            border={"1px solid"}
            borderColor={"gray.200"}
        />

        <IconButton
            aria-label="Add to wishlist"
            position="absolute"
            top={3}
            right={3}
            bg="whiteAlpha.800"
            _hover={{ bg: "blue.100", color: "blue.500" }}
            size="md"
            borderRadius="full"
            border={"1px solid gray"}
        >
            <LuHeart color="gray" size={20} />
        </IconButton>
      </Box>

      <Box p={6} flex="1">
            <Text fontSize="sm" color="gray.500" mb={1} letterSpacing="wide">
                {category}
            </Text>

            <Text fontWeight="semibold" fontSize="md" color="gray.800" mb={2} noOfLines={2}>
                {name}
            </Text>

            <HStack>
                <FaStar color="#FFD700" size={16} />
                <Text fontSize="sm" color="gray.700">
                    {rating}
                </Text>

                <Text fontSize="sm" color="gray.500">
                    ({sold} sold)
                </Text>
            </HStack>
      </Box>

      <Flex px={6} pb={6} justifyContent="space-between">
            <Text fontWeight="semibold" fontSize="2xl" color="blue.400" mb={4}>
                Rp {price}
            </Text>

            <IconButton
                bg={"blue.400"}
                variant="solid"
                size="md"
                as="a"
            >
                <LuShoppingCart />
            </IconButton>
        </Flex>
    </Box>
  );
};