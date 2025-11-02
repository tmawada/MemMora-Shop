import { toaster } from "@/components/ui/toaster";
import type { LoginDTO, RegisterDTO } from "@/interfaces/auth/auth";
import { login, register } from "@/service/authServices";
import { Button, Flex, Heading, Span, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { FloatingLabelInput } from "@/components/FloatingLabelInput";

export default function LoginPage () {

    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [confPassword, setConfPassword] = useState("");
    const [email, setEmail] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const nav = useNavigate();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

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
        }
        finally {
            setIsLoading(false);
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
            minH={"100vh"}
            alignItems="center"
            justifyContent="center"
            bg="gray.50"
            px={{ base: 4, md: 0 }}
            py={{ base: 8, md: 8 }}
        >
            <form onSubmit={handleRegister} style={{ width: '100%', maxWidth: '450px' }}>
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
                    gap={5}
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
                            Join MemMora
                        </Heading>
                        <Text fontSize={{ base: "xs", md: "sm" }} color={"gray.500"}>
                            Create your account to start shopping for computer components
                        </Text>
                    </Flex>

                    <Flex
                        flexDir={"column"}
                        w={"full"}
                        gap={4}
                    >
                        <FloatingLabelInput
                            label="Name"
                            value={name}
                            onValueChange={setName}
                            required
                        />

                        <FloatingLabelInput
                            label="Username"
                            value={username}
                            onValueChange={setUsername}
                            required
                        />

                        <FloatingLabelInput
                            label="Email"
                            type="email"
                            value={email}
                            onValueChange={setEmail}
                            required
                        />

                        <FloatingLabelInput
                            label="Password"
                            type="password"
                            value={password}
                            onValueChange={setPassword}
                            required
                        />

                        <FloatingLabelInput
                            label="Confirm Password"
                            type="password"
                            value={confPassword}
                            onValueChange={setConfPassword}
                            required
                        />
                    </Flex>

                    {errorMessage && (
                        <Text fontSize={"sm"} color={"red.500"} w={"full"} textAlign="center">
                            {errorMessage}
                        </Text>
                    )}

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
                        Create Account
                    </Button>

                    <Flex
                        flexDir={{ base: "column", sm: "row" }}
                        gap={{ base: 1, sm: 1 }}
                        align="center"
                        fontSize={{ base: "xs", md: "sm" }}
                    >
                        <Text color="gray.600">
                            Already have an account?
                        </Text>
                        <Span 
                            color={"blue.400"} 
                            cursor={"pointer"}
                            fontWeight="semibold"
                            _hover={{color:"blue.600", textDecoration: "underline"}}
                            onClick={navigateLoginPage}
                        >
                            Sign In
                        </Span>
                    </Flex>
                </Flex>
            </form>
        </Flex>
    )
}