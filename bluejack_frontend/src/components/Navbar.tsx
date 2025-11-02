import { useAuth } from "@/context/AuthContext";
import { Flex, Box, Input, Button, Text, IconButton, Separator } from "@chakra-ui/react";
import { LuLayoutDashboard, LuLogOut, LuShoppingCart, LuUserRound } from "react-icons/lu";
import { useNavigate, useLocation, useSearchParams } from "react-router";
import { useState, useEffect } from "react";

export const Navbar = () => {

    const {username, role, logout} = useAuth();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState("");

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

    const navigateAdminDashboard = () => {
        nav("/admin/dashboard")
    }

    useEffect(() => {
        if (location.pathname === "/products") {
            const searchFromUrl = searchParams.get("search") || ""
            setSearchQuery(searchFromUrl)
        } 
        else {
            setSearchQuery("")
        }
    }, [location.pathname, searchParams])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            if (location.pathname === "/products") {
                
                const params = new URLSearchParams(searchParams)
                params.set("search", searchQuery)
                setSearchParams(params)
            } 
            else {
                nav(`/products?search=${encodeURIComponent(searchQuery)}`)
            }
        }
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSearchQuery(value)
        
        if (location.pathname === "/products") {
            const params = new URLSearchParams(searchParams)
            if (value.trim()) {
                params.set("search", value)
            } else {
                params.delete("search")
            }
            setSearchParams(params)
        }
    }

    const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleSearch(e as React.FormEvent)
        }
    }

    return (
        <Flex
            position={"sticky"}
            top={0}
            w="full"
            h="80px"
            bg={"white"}
            zIndex={100}
            alignItems="center"
            justifyContent={"space-between"}
            px={8}
            borderBottom={"2px solid"}
            borderColor={"blue.100"}
        >
            <Flex
                flex={1}
            >
                <Text 
                    fontSize="2xl" 
                    fontWeight="bold" 
                    color="blue.400"
                    fontStyle={"italic"}
                    cursor={"pointer"}
                    onClick={navigateHomePage}
                >
                    MemMora
                </Text>

                <Box mx={8} flex={1} maxW="500px">
                    <Input
                        placeholder="Search products"
                        bg="white"
                        borderRadius="md"
                        _placeholder={{ color: "gray.400" }}
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onKeyPress={handleSearchKeyPress}
                    />
                </Box>

                <IconButton 
                    aria-label="cart" 
                    variant={"ghost"} 
                    _hover={{color:"blue.400", bg:"white"}}
                    onClick={navigateCartPage}
                >
                    <LuShoppingCart/>
                </IconButton>

            </Flex>

            <Flex gap={4} align="center">
            {username ? (
            <>
                {
                    role === "admin" ? 
                    <Flex
                        rounded={"full"}
                        color={"blue.400"}
                        _hover={{color:"blue.800", borderColor: "blue.400"}}
                        cursor={"pointer"}
                        onClick={navigateAdminDashboard}
                        mr={3}
                    >
                        <LuLayoutDashboard size={"1.5rem"}/>
                    </Flex>
                    :
                    <></>
                }


                <Flex
                    gapX={"1rem"}
                    role="group"
                    cursor={"pointer"}
                    _hover={{color:"blue.400", borderColor: "blue.400"}}
                    onClick={navigateUserPage}
                >
                    <Flex
                        rounded={"full"}
                        border={"1px solid black"}
                        _groupHover={{color:"blue.400", borderColor: "blue.400"}}
                    >
                        <LuUserRound size={"1.5rem"}/>
                    </Flex>
                    <Text 
                        fontWeight="semibold"
                        _groupHover={{color:"blue.400"}}
                        cursor={"pointer"}
                    >
                        {username}
                    </Text>
                </Flex>

                <Separator orientation="vertical" height="6"/>

                <IconButton 
                    aria-label="logout"
                    onClick={logout} 
                    variant={"ghost"} 
                    _hover={{color:"blue.400", bg:"white"}}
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