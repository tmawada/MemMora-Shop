import { toaster } from "@/components/ui/toaster";
import { useAuth } from "@/context/AuthContext";
import type { LoginDTO } from "@/interfaces/auth/auth";
import { login } from "@/service/authServices";
import { Button, Flex, Heading, Span, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { FloatingLabelInput } from "@/components/FloatingLabelInput";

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
        >
            <form onSubmit={handleLogin} style={{ width: '100%', maxWidth: '450px' }}>
                <Flex 
                    w={"full"}
                    maxW={"450px"}
                    bg="white"
                    boxShadow="xl"
                    borderRadius="xl"
                    flexDir={"column"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    px={{ base: 6, md: 10 }}
                    py={{ base: 8, md: 10 }}
                    gap={6}
                >
                    
                    <Flex
                        justifyContent={"flex-start"}
                        alignItems={"flex-start"}
                        w={"full"}
                        flexDir={"column"}
                        gap={2}
                    >
                        <Heading 
                            size={{ base: "lg", md: "xl" }}
                            color="blue.400"
                            fontWeight="bold"
                        >
                            Welcome Back!
                        </Heading>
                        <Text fontSize={{ base: "xs", md: "sm" }} color={"gray.500"}>
                            Sign in to your MemMora account to continue shopping
                        </Text>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                        gap={5}
                    >
                        <FloatingLabelInput
                            label="Username"
                            value={username}
                            onValueChange={setUsername}
                            color={"black"}
                            required
                        />

                        <FloatingLabelInput
                            label="Password"
                            type="password"
                            value={password}
                            onValueChange={setPassword}
                            color={"black"}
                            required
                        />
                    </Flex>

                    <Button
                        bg={"blue.400"}
                        w={"full"}
                        fontWeight={"bold"}
                        color="white"
                        size={{ base: "md", md: "lg" }}
                        _hover={{bg: "blue.500"}}
                        _active={{bg: "blue.600"}}
                        type="submit"
                        loading={isLoading}
                        mt={2}
                    >
                        Sign In
                    </Button>

                    <Flex
                        flexDir={{ base: "column", sm: "row" }}
                        gap={{ base: 1, sm: 1 }}
                        align="center"
                        fontSize={{ base: "xs", md: "sm" }}
                    >
                        <Text color="gray.600">
                            Don't have an account?
                        </Text>
                        <Span 
                            color={"blue.400"} 
                            cursor={"pointer"}
                            fontWeight="semibold"
                            _hover={{color:"blue.600", textDecoration: "underline"}}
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