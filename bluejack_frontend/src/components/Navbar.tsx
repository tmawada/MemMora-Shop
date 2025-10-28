import { useAuth } from "@/context/AuthContext";
import { Flex, Box, Input, Button, Text, IconButton, Separator } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { LuLogOut, LuShoppingCart } from "react-icons/lu";
import { useNavigate } from "react-router";

export const Navbar = () => {

    const [currUser, setCurrUser] = useState("");

    const {username, role, logout} = useAuth();

    const nav = useNavigate();

    const navigateHomePage = () => {
        nav("/home-page")
    }

    const navigateUserPage = () => {
        nav("/user")
    }

    const navigateCartPage = () => {
        nav("/cart")
    }

    return (
        <Flex
            w="full"
            h="100px"
            bg={
                role == "user" ?
                "blue.100" : "blue.500"
            }
            alignItems="center"
            justifyContent={"space-between"}
            px={8}
            >
            <Flex
                flex={1}
            >
                {/* Logo */}
                <Text 
                    fontSize="2xl" 
                    fontWeight="bold" 
                    color="white"
                    fontStyle={"italic"}
                    cursor={"pointer"}
                    onClick={navigateHomePage}
                >
                    Bluejack
                </Text>

                {/* Search Bar */}
                <Box mx={8} flex={1} maxW="500px">
                    <Input
                    placeholder="Search products"
                    bg="white"
                    borderRadius="md"
                    _placeholder={{ color: "gray.400" }}
                    />
                </Box>

                <IconButton 
                    aria-label="cart" 
                    variant={"ghost"} 
                    color={"white"} 
                    _hover={{color:"blue.100", bg:"white"}}
                    onClick={navigateCartPage}
                >
                    <LuShoppingCart/>
                </IconButton>

            </Flex>

            {/* Right Side Links/Buttons */}
            
            <Flex gap={4} align="center">
            {username ? (
            <>
                <Text 
                    color="white" 
                    fontWeight="semibold"
                    _hover={{color:"gray.300"}}
                    cursor={"pointer"}
                    onClick={navigateUserPage}
                >
                    {username}
                </Text>

                <Separator orientation="vertical" height="6"/>

                <IconButton 
                    aria-label="logout"
                    onClick={logout} 
                    variant={"ghost"} 
                    color={"white"}
                    _hover={{color:"blue.100", bg:"white"}}
                >
                    <LuLogOut/>
                </IconButton>
            </>
            ) : (
            <>
                <Button 
                    variant="ghost" 
                    color="white" 
                    fontWeight="semibold" 
                >
                    Login
                </Button>
                <Button 
                    variant="solid" 
                    colorScheme="blue" 
                    fontWeight="semibold" 
                >
                    Register
                </Button>
            </>
            )}
        </Flex>

        </Flex>
    );
};