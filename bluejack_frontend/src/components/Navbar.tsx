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
            h={{ base: "auto", md: "80px" }}
            minH={{ base: "60px", md: "80px" }}
            bg={"white"}
            zIndex={100}
            alignItems="center"
            justifyContent={"space-between"}
            px={{ base: 4, md: 6, lg: 8 }}
            py={{ base: 3, md: 0 }}
            borderBottom={"2px solid"}
            borderColor={"blue.100"}
            flexWrap={{ base: "wrap", md: "nowrap" }}
        >
            {/* Left section: Logo + Search + Cart */}
            <Flex
                flex={{ base: "0 0 100%", md: 1 }}
                alignItems="center"
                gap={{ base: 2, md: 0 }}
                justifyContent={{ base: "space-between", md: "flex-start" }}
                order={{ base: 1, md: 1 }}
            >
                <Text 
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight="bold" 
                    color="blue.400"
                    fontStyle={"italic"}
                    cursor={"pointer"}
                    onClick={navigateHomePage}
                    flexShrink={0}
                >
                    MemMora.ID
                </Text>

                <Box 
                    mx={{ base: 0, md: 8 }} 
                    flex={{ base: 1, md: 1 }}
                    maxW={{ base: "none", md: "500px" }}
                    display={{ base: "none", sm: "block" }}
                >
                    <Input
                        placeholder="Search products"
                        bg="white"
                        borderRadius="md"
                        _placeholder={{ color: "gray.400" }}
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onKeyPress={handleSearchKeyPress}
                        size={{ base: "sm", md: "md" }}
                    />
                </Box>

                <IconButton 
                    aria-label="cart" 
                    variant={"ghost"} 
                    size={{ base: "sm", md: "md" }}
                    _hover={{color:"blue.400", bg:"white"}}
                    onClick={navigateCartPage}
                    flexShrink={0}
                >
                    <LuShoppingCart/>
                </IconButton>

            </Flex>

            {/* Right section: User info + Actions */}
            <Flex 
                gap={{ base: 2, md: 4 }} 
                align="center"
                order={{ base: 3, md: 2 }}
                flex={{ base: "0 0 100%", md: "0 0 auto" }}
                justifyContent={{ base: "flex-end", md: "flex-start" }}
                mt={{ base: 0, md: 0 }}
            >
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
                        mr={{ base: 0, md: 3 }}
                    >
                        <LuLayoutDashboard size={"1.5rem"}/>
                    </Flex>
                    :
                    <></>
                }


                <Flex
                    gapX={{ base: 2, md: "1rem" }}
                    role="group"
                    cursor={"pointer"}
                    _hover={{color:"blue.400", borderColor: "blue.400"}}
                    onClick={navigateUserPage}
                    alignItems="center"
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
                        display={{ base: "none", sm: "block" }}
                        fontSize={{ base: "sm", md: "md" }}
                    >
                        {username}
                    </Text>
                </Flex>

                <Separator 
                    orientation="vertical" 
                    height="6"
                    display={{ base: "none", sm: "block" }}
                />

                <IconButton 
                    aria-label="logout"
                    onClick={logout} 
                    variant={"ghost"} 
                    size={{ base: "sm", md: "md" }}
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
                    size={{ base: "sm", md: "md" }}
                    display={{ base: "none", sm: "inline-flex" }}
                >
                    Login
                </Button>
                <Button 
                    variant="solid" 
                    colorScheme="blue" 
                    fontWeight="semibold"
                    size={{ base: "sm", md: "md" }}
                >
                    Register
                </Button>
            </>
            )}
        </Flex>

        </Flex>
    );
};