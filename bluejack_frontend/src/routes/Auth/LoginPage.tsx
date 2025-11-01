import { toaster } from "@/components/ui/toaster";
import { useAuth } from "@/context/AuthContext";
import type { LoginDTO } from "@/interfaces/auth/auth";
import { login } from "@/service/authServices";
import { Button, Flex, Heading, Input, Span, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function LoginPage () {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const nav = useNavigate();

    const { setAuth } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();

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
    };

    const navigateRegisterPage = () => {
        nav("/register")
    }

    return(
        
        <Flex
            w={"full"}
            h={"100vh"}
            alignItems="center"
            justifyContent="center"
            flexDir={"column"}
        >

            <form onSubmit={handleLogin} >
                <Flex 
                    w={"450px"}
                    h={"fit-content"}
                    border={"0.5px solid"}
                    borderColor={"blackAlpha.400"}
                    borderRadius={6}
                    flexDir={"column"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    px={10}
                    py={10}
                    gap={3}
                >
                    <Flex
                        justifyContent={"flex-start"}
                        alignItems={"flex-start"}
                        w={"full"}
                        flexDir={"column"}
                        mb={"5"}
                    >
                        <Heading >Welcome to Bluejack Shop</Heading>
                        <Text fontSize={"sm"} color={"gray.400"}>Sign in to your account to continue shopping</Text>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                    >
                        <Text fontSize={"sm"}> Username </Text>
                        <Input
                            placeholder="Enter your username"
                            w={"full"}
                            border={"0.5px solid"}
                            borderRadius={6}
                            _focus={{borderColor:"blue.400", borderWidth:2}}
                            onChange={(e) => {setUsername(e.target.value)}}
                        >
                        </Input>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                    >
                        <Text fontSize={"sm"}> Password</Text>
                        <Input
                            placeholder="Enter your password"
                            type={"password"}
                            w={"full"}
                            border={"0.5px solid"}
                            borderRadius={6}
                            _focus={{borderColor:"blue.400", borderWidth:2}}
                            onChange={(e) => {setPassword(e.target.value)}}
                        >
                        </Input>
                    </Flex>

                    <Button
                        bg={"blue.600"}
                        w={"full"}
                        fontWeight={"bold"}
                        _hover={{bg: "blue.200"}}
                        type="submit"
                    >
                        Login
                    </Button>

                    <Text mt={5} fontSize={"sm"}>
                        {"Don't have an account ? "}

                        <Span 
                            color={"blue.400"} 
                            cursor={"pointer"}
                            _hover={{color:"blue.300"}}
                            onClick={navigateRegisterPage}
                        >
                             Click here
                        </Span>
                    </Text>

                </Flex>
            </form>

        </Flex>
    )
}