import { toaster } from "@/components/ui/toaster";
import type { LoginDTO, RegisterDTO } from "@/interfaces/auth/auth";
import { login, register } from "@/service/authServices";
import { Button, Flex, Heading, Input, Span, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function LoginPage () {

    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [confPassword, setConfPassword] = useState("");
    const [email, setEmail] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const nav = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        const isValid = await validateForm();

        if (!isValid) return;

        const data: RegisterDTO = {
            name: name,
            username: username,
            email: email,
            password: password,
        }

        try{
            await register(data);

            toaster.create({
                title: `Register Successful`,
                type: "success",
            })

            setTimeout(()=>{
                navigateLoginPage();
            }, 1000)

        }
        catch(err){
            const mes = String(err);
            setErrorMessage(mes);

            // toaster.create({
            //     title: `${mes}`,
            //     type: "error"
            // })
        }
    };

    const validateForm = async () => {
        if( name.trim() === ""){
            setErrorMessage("Name can't be empty");
            return false;
        }
        if(username.trim() === ""){
            setErrorMessage("Username can't be empty");
            return false;
        }
        if(email.trim() === ""){
            setErrorMessage("Email can't be empty");
            return false;
        }
        if(password.trim() === ""){
            setErrorMessage("Password can't be empty");
            return false;
        }
        if(confPassword.trim() === ""){
            setErrorMessage("Confirm Password can't be empty");
            return false;
        }
        if(confPassword.trim() !== password.trim()){
            setErrorMessage("Confirm password must be same with password");
            return false;
        }
        setErrorMessage("")
        return true;
    }

    const navigateLoginPage = () => {
        nav("/login")
    }

    return(
        <Flex
            w={"full"}
            h={"100vh"}
            justifyContent={"center"}
            alignItems={"center"}
            flexDir={"column"}
        >

            <form onSubmit={handleRegister} >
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
                    py={5}
                    gap={3}
                >
                    <Flex
                        justifyContent={"flex-start"}
                        alignItems={"flex-start"}
                        w={"full"}
                        flexDir={"column"}
                        mb={"5"}
                    >
                        <Heading >Register to Bluejack</Heading>
                        <Text fontSize={"sm"} color={"gray.400"}>Join us to start shopping for computer components</Text>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                    >
                        <Text fontSize={"sm"}> Name </Text>
                        <Input
                            placeholder="Enter your name"
                            w={"full"}
                            border={"0.5px solid"}
                            borderRadius={6}
                            _focus={{borderColor:"blue.100", borderWidth:2}}
                            onChange={(e) => {setName(e.target.value)}}
                        >
                        </Input>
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
                            _focus={{borderColor:"blue.100", borderWidth:2}}
                            onChange={(e) => {setUsername(e.target.value)}}
                        >
                        </Input>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                    >
                        <Text fontSize={"sm"}> Email </Text>
                        <Input
                            placeholder="Enter your email"
                            w={"full"}
                            border={"0.5px solid"}
                            borderRadius={6}
                            _focus={{borderColor:"blue.100", borderWidth:2}}
                            type="email"
                            onChange={(e) => {setEmail(e.target.value)}}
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
                            _focus={{borderColor:"blue.100", borderWidth:2}}
                            onChange={(e) => {setPassword(e.target.value)}}
                        >
                        </Input>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                    >
                        <Text fontSize={"sm"}> Confirm Password</Text>
                        <Input
                            placeholder="Enter your confirm password"
                            type={"password"}
                            w={"full"}
                            border={"0.5px solid"}
                            borderRadius={6}
                            _focus={{borderColor:"blue.100", borderWidth:2}}
                            onChange={(e) => {setConfPassword(e.target.value)}}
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
                        Register
                    </Button>

                    <Text fontSize={"sm"} color={"red"} m={0} p={0}>
                        {errorMessage}
                    </Text>

                    <Text mt={5} fontSize={"sm"}>
                        {"Already have an account ? "}

                        <Span 
                            color={"blue.100"} 
                            cursor={"pointer"}
                            _hover={{color:"blue.300"}}
                            onClick={navigateLoginPage}
                        >
                             Click here
                        </Span>
                    </Text>

                </Flex>
            </form>

        </Flex>
    )
}