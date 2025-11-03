import { toaster } from "@/components/ui/toaster";
import type { RegisterDTO } from "@/interfaces/auth/auth";
import { register } from "@/service/authServices";
import { Button, Flex, Heading, Span, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { FloatingLabelInput } from "@/components/FloatingLabelInput";
import { MemoraLogo } from "@/components/MemoraLogo";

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

            <form onSubmit={handleRegister} style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 1 }}>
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
                    gap={7}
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
                            Create Account
                        </Heading>
                        <Text fontSize={{ base: "xs", md: "sm" }} color={"gray.600"}>
                            Join MemMora to start building your dream PC setup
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
                            color="gray.900"
                            required
                        />

                        <FloatingLabelInput
                            label="Username"
                            value={username}
                            onValueChange={setUsername}
                            color="gray.900"
                            required
                        />

                        <FloatingLabelInput
                            label="Email"
                            type="email"
                            value={email}
                            onValueChange={setEmail}
                            color="gray.900"
                            required
                        />

                        <FloatingLabelInput
                            label="Password"
                            type="password"
                            value={password}
                            onValueChange={setPassword}
                            color="gray.900"
                            required
                        />

                        <FloatingLabelInput
                            label="Confirm Password"
                            type="password"
                            value={confPassword}
                            onValueChange={setConfPassword}
                            color="gray.900"
                            required
                        />
                    </Flex>

                    {errorMessage && (
                        <Text fontSize={"sm"} color={"red.600"} w={"full"} textAlign="center" fontWeight="medium">
                            {errorMessage}
                        </Text>
                    )}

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
                        Create Account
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
                            Already have an account?
                        </Text>
                        <Span 
                            color="blue.600"
                            cursor={"pointer"}
                            fontWeight="semibold"
                            _hover={{color: "blue.700", textDecoration: "underline"}}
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