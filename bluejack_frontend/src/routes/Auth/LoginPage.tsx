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

    const redirectToHome = () => {
        nav("/home-page")
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        const data: LoginDTO = {
            username: username,
            password: password
        }

        try{
            const res = await login(data);
            
            setAuth(res.username, res.role);

            toaster.create({    
                title: `Login Successful`,
                type: "success",
            })

            setTimeout(()=>{
                redirectToHome();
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
            justifyContent={"center"}
            alignItems={"center"}
            flexDir={"column"}
        >
            <Heading
                color={"blue.100"}
                fontSize={"4xl"}
                marginBottom={5}
                fontStyle={"italic"}
            > 
                Bluejack
            </Heading>

            <form onSubmit={handleLogin} >
                <Flex 
                    w={"fit-content"}
                    h={"fit-content"}
                    border={"0.5px solid"}
                    borderColor={"blackAlpha.400"}
                    borderRadius={6}
                    flexDir={"column"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    px={10}
                    py={10}
                    gap={5}
                >
                    <Flex
                        justifyContent={"center"}
                        alignItems={"center"}
                        w={"full"}
                    >
                        <Heading >Login to Bluejack Shop</Heading>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"250px"}
                    >
                        <Text fontSize={"sm"}> Username </Text>
                        <Input
                            placeholder="Enter your username"
                            w={"full"}
                            border={"0.5px solid"}
                            borderColor={"blue.100"}
                            borderRadius={6}
                            // value={(e) => {setUsername(e)}}
                            onChange={(e) => {setUsername(e.target.value)}}
                        >
                        </Input>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"250px"}
                    >
                        <Text fontSize={"sm"}> Password</Text>
                        <Input
                            placeholder="Enter your password"
                            type={"password"}
                            w={"full"}
                            border={"0.5px solid"}
                            borderColor={"blue.100"}
                            borderRadius={6}
                            onChange={(e) => {setPassword(e.target.value)}}
                        >
                        </Input>
                    </Flex>

                    <Button
                        bg={"blue.100"}
                        w={"full"}
                        fontWeight={"bold"}
                        _hover={{bg: "blue.200"}}
                        type="submit"
                    >
                        Login
                    </Button>

                    <Text fontSize={"sm"}>
                        {"Don't have an account ? "}

                        <Span 
                            color={"blue.100"} 
                            cursor={"pointer"}
                            _hover={{color:"blue.300"}}
                            onClick={navigateRegisterPage}
                        >
                             Click here
                        </Span>
                    </Text>

                </Flex>
            </form>

            <Text marginTop={5} fontSize={"sm"} >@Bluejack 2025</Text>

        </Flex>
    )
}