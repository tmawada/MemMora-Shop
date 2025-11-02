import { Button, Flex, Heading, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router";

export default function UnauthorizedPage() {
  const navigate = useNavigate();
  return (
    <Flex direction="column" align="center" justify="center" h="100vh">
      <Heading color="red.500" mb={4} fontSize={"2xl"}>Unauthorized</Heading>
      <Heading mb={4} fontSize={"2xl"}>401</Heading>
      <Text mb={6}>You do not have permission to access this page.</Text>
      <Button bg={"blue.400"} color="white" fontWeight={"bold"}  onClick={() => navigate("/home-page")}>
        Back to Home
      </Button>
    </Flex>
  );
}