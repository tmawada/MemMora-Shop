import { toaster } from "@/components/ui/toaster";
import { useAuth } from "@/context/AuthContext";
import type { LoginDTO } from "@/interfaces/auth/auth";
import { login } from "@/service/authServices";
import { Button, Flex, Heading, Span, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { FloatingLabelInput } from "@/components/FloatingLabelInput";
import { MemoraLogo } from "@/components/MemoraLogo";

export default function LoginPage () {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const nav = useNavigate();

    const { setAuth } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const data: LoginDTO = {
            username: username,
            password: password
        }

        try{
            const res = await login(data);
            
            setAuth(res.sub, res.username, res.role, res.email);

            toaster.create({    
                title: `Login Successful`,
                type: "success",
            })

            setTimeout(() => {
                if (res.role === "admin") {
                    nav("/admin/dashboard")
                } else {
                    nav("/home-page")
                }
            }, 500)

        }
        catch(err){
            toaster.create({
                title: `${err}`,
                type: "error"
            })
        }
        finally {
            setIsLoading(false);
        }
    };

    const navigateRegisterPage = () => {
        nav("/register")
    }

    return(
        <Flex
            w={"full"}
            minH={"100vh"}
            alignItems="center"
            justifyContent="center"
            bg="gray.50"
            px={{ base: 4, md: 0 }}
            py={{ base: 8, md: 0 }}
            position="relative"
            overflow="hidden"
        >
            
            <Flex
                position="absolute"
                inset={0}
                opacity={0.4}
                backgroundImage="linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)"
                backgroundSize="50px 50px"
            />
            
            
            <Flex
                position="absolute"
                w="400px"
                h="400px"
                bgGradient="to-br"
                gradientFrom="blue.500"
                gradientTo="cyan.500"
                borderRadius="full"
                filter="blur(120px)"
                opacity={0.15}
                top="-200px"
                right="-200px"
            />

            <form onSubmit={handleLogin} style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 1 }}>
                <Flex 
                    w={"full"}
                    maxW={"480px"}
                    bg="white"
                    border="1px solid"
                    borderColor="gray.200"
                    boxShadow="lg"
                    borderRadius="xl"
                    flexDir={"column"}
                    px={{ base: 6, md: 12 }}
                    py={{ base: 8, md: 12 }}
                    gap={8}
                >
                    
                    <Flex
                        w={"full"}
                        flexDir={"column"}
                        borderBottom="2px solid"
                        borderColor="gray.100"
                        pb={6}
                        justifyContent={"center"}
                    >
                        <MemoraLogo/>
                    </Flex>
                    <Flex
                        w={"full"}
                        flexDir={"column"}
                        gap={3}
                    >
                        <Heading 
                            size={{ base: "md", md: "lg" }}
                            color="gray.800"
                            fontWeight="semibold"
                        >
                            Welcome Back
                        </Heading>
                        <Text fontSize={{ base: "xs", md: "sm" }} color={"gray.600"}>
                            Sign in to access your account and continue shopping
                        </Text>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                        gap={4}
                    >
                        <FloatingLabelInput
                            label="Username"
                            value={username}
                            onValueChange={setUsername}
                            color={"gray.900"}
                            required
                        />

                        <FloatingLabelInput
                            label="Password"
                            type="password"
                            value={password}
                            onValueChange={setPassword}
                            color={"gray.900"}
                            required
                        />
                    </Flex>

                    <Button
                        bg="blue.600"
                        w={"full"}
                        fontWeight={"semibold"}
                        color="white"
                        size={{ base: "md", md: "lg" }}
                        _hover={{
                            bg: "blue.700"
                        }}
                        _active={{
                            bg: "blue.800"
                        }}
                        type="submit"
                        loading={isLoading}
                        borderRadius="md"
                    >
                        Sign In
                    </Button>

                    <Flex
                        flexDir={{ base: "column", sm: "row" }}
                        gap={{ base: 1, sm: 1 }}
                        align="center"
                        justify="center"
                        fontSize={{ base: "xs", md: "sm" }}
                        pt={2}
                        borderTop="1px solid"
                        borderColor="gray.100"
                    >
                        <Text color="gray.600">
                            Don't have an account?
                        </Text>
                        <Span 
                            color="blue.600"
                            cursor={"pointer"}
                            fontWeight="semibold"
                            _hover={{color: "blue.700", textDecoration: "underline"}}
                            onClick={navigateRegisterPage}
                        >
                            Create Account
                        </Span>
                    </Flex>
                </Flex>
            </form>
        </Flex>
    )
}