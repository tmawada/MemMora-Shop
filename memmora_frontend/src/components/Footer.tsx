import { Box, Container, Flex, Text, VStack, Link } from "@chakra-ui/react";

export const Footer = () => {
    return (
        <Box 
            as="footer" 
            bg="gray.800" 
            color="white" 
            py={{ base: 8, md: 10 }}
            mt="auto"
            w="full"
        >
            <Container maxW="7xl">

                {/* Top Section */}
                <Flex
                    flexDir={{ base: "column", md: "row" }}
                    justifyContent="center"
                    alignItems="center"
                    gap={{ base: 8, md: 4 }}
                >
                    
                    <VStack align="center" gap={3} flex={1}>
                        <Text fontSize="xl" fontWeight="bold" color="blue.400" fontStyle={"italic"}>
                            MemMora.ID
                        </Text>
                        <Text fontSize="sm" color="gray.400" textAlign="center">
                            Your trusted destination for premium computer components and PC building essentials.
                        </Text>
                    </VStack>

                    <VStack align="center" gap={2} flex={1}>
                        <Text fontSize="md" fontWeight="semibold" mb={1}>
                            Quick Links
                        </Text>
                        <Link href="/products" fontSize="sm" color="gray.400" _hover={{ color: "blue.400" }}>
                            Shop
                        </Link>
                        <Link href="/cart" fontSize="sm" color="gray.400" _hover={{ color: "blue.400" }}>
                            Cart
                        </Link>
                        <Link href="/user" fontSize="sm" color="gray.400" _hover={{ color: "blue.400" }}>
                            My Account
                        </Link>
                    </VStack>

                    <VStack align="center" gap={2} flex={1}>
                        <Text fontSize="md" fontWeight="semibold" mb={1}>
                            Contact
                        </Text>
                        <Text fontSize="sm" color="gray.400">
                            Email: support@memmora.com
                        </Text>
                        <Text fontSize="sm" color="gray.400">
                            Instagram: memmora.id
                        </Text>
                    </VStack>

                </Flex>

                {/* Bot Section */}
                <Box 
                    mt={8} 
                    pt={6} 
                    borderTop="1px" 
                    borderColor="gray.700"
                    textAlign="center"
                >
                    <Text fontSize="sm" color="gray.500">
                        © {new Date().getFullYear()} MemMora. All rights reserved.
                    </Text>
                </Box>
            </Container>
        </Box>
    );
};
