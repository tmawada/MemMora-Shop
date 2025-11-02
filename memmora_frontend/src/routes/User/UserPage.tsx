import {
  Box,
  Container,
  Heading,
  Button,
  VStack,
  HStack,
  Text,
  Flex,
  Input,
} from "@chakra-ui/react"
import { useAuth } from "@/context/AuthContext"
import { LuArrowLeft, LuUserRound } from "react-icons/lu"
import { useEffect, useState } from "react"
import { getUserCheckouts } from "@/service/checkoutService"
import { CheckoutItem } from "@/components/Checkout/CheckoutItem"
import { CustomDialog } from "@/components/CustomDialog"
import { useDialog } from "@/hooks/useDialog"
import { UpdateUser } from "@/service/userService"
import { toaster } from "@/components/ui/toaster"

export const UserPage = () => {
  const {userId, username, email, logout, updateUserInfo} = useAuth();

  const [userCheckout, setUserCheckout] = useState<{id: string}[]>([]);
  
  const editDialog = useDialog();
  const [editName, setEditName] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchUserCheckout = async () => {

      if(!userId) return;

      try {
        const res = await getUserCheckouts(userId);
        setUserCheckout(res);
      } catch (e) {
        console.error("Failed to fetch checkouts:", e);
      }
    }

    fetchUserCheckout();
  }, [userId]);

  const handleOpenEditDialog = () => {
    setEditName(username || "");
    setEditUsername(username || "");
    setEditEmail(email || "");
    editDialog.open();
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editName.trim() || !editUsername.trim() || !editEmail.trim()) {
      toaster.create({
        title: "All fields are required",
        type: "error"
      });
      return;
    }

    setIsUpdating(true);
    try {
      await UpdateUser(userId!, {
        name: editName,
        username: editUsername,
        email: editEmail
      });

      updateUserInfo({
        username: editUsername,
        email: editEmail
      });

      toaster.create({
        title: "Profile updated successfully",
        type: "success"
      });

      editDialog.close();
      
    } catch (e) {
      console.error("Failed to update profile:", e);
      toaster.create({
        title: "Failed to update profile",
        type: "error"
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="6xl" py={8}>
        <a href="/home-page">
          <HStack 
            color="blue.400" 
            _hover={{ textDecoration: "underline" }} 
            mb={8}
          >
            <LuArrowLeft size={16} />
            <Text fontSize="sm">Back to Home</Text>
          </HStack>
        </a>

        <Heading size="2xl" mb={8} color="black">
          My Account
        </Heading>

        <Flex 
          gap={8}
          flexDir={{ base: "column", lg: "row" }}
          w="full"
        >
          
          <Flex
            flexDir="column"
            w={{ base: "full", lg: "350px" }}
            h="fit-content"
            bg="white"
            borderRadius="lg"
            p={6}
            border="1px solid"
            borderColor="gray.200"
            position={{ base: "static", lg: "sticky" }}
            top={24}
          >
            <VStack gap={4}>
              <Flex
                align="center"
                justify="center"
                border="2px solid"
                borderColor="blue.400"
                borderRadius="full"
                w="80px"
                h="80px"
                bg="blue.50"
              >
                <LuUserRound size="2.5rem" color="#3b82f6" />
              </Flex>
              
              <VStack gap={1}>
                <Heading size="lg">
                  {username || "User"}
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  {email || "Ga ada email"}
                </Text>
              </VStack>

              <VStack w="full" gap={2}>
                <Button 
                  w="full" 
                  bg="blue.400" 
                  color="white"
                  fontWeight="bold"
                  _hover={{ bg: "blue.500" }}
                  onClick={handleOpenEditDialog}
                >
                  Edit Profile
                </Button>
                <Button 
                  w="full" 
                  variant="outline"
                  colorScheme="red"
                  fontWeight="bold"
                  onClick={logout}
                >
                  Logout
                </Button>
              </VStack>
            </VStack>
          </Flex>

          <Flex flexDir="column" flex={1}>
            <Heading size="lg" mb={6}>
              Order History
            </Heading>
            
            {
              userCheckout.length === 0 ? 
              <Flex
                flexDir={"column"} 
                textAlign="center" 
                py={12}
                bg="white"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="lg"
                p={6}
                transition="all 0.2s"
                _hover={{ 
                    borderColor: "blue.300",
                    boxShadow: "md"
                }}
              >
                <Text 
                  fontSize="xl" 
                  color="gray.600" 
                  mb={4}
                >
                  There's no order yet
                </Text>
                <a href="/home-page">
                  <Button bg={"blue.400"} fontWeight={"bold"}>
                    Start Shopping
                  </Button>
                </a>
              </Flex>
              :
              <Flex
                w={"full"}
                flexDir={"column"}
              >
                {
                  userCheckout.map((checkout) => (
                    <CheckoutItem key={checkout.id} checkoutId={checkout.id}/>
                  ))
                }
              </Flex>

            }
          </Flex>
        </Flex>
        
        <CustomDialog
          isOpen={editDialog.isOpen}
          onClose={editDialog.close}
          maxWidth="500px"
        >
          <form onSubmit={handleUpdateProfile}>
            <VStack align="stretch" gap={4}>
              <Heading size="lg" mb={2}>Edit Profile</Heading>
              
              <VStack align="stretch" gap={4}>
                <Box>
                  <Text fontSize="sm" fontWeight="semibold" mb={2}>
                    Name
                  </Text>
                  <Input
                    placeholder="Enter your name"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                  />
                </Box>

                <Box>
                  <Text fontSize="sm" fontWeight="semibold" mb={2}>
                    Username
                  </Text>
                  <Input
                    placeholder="Enter your username"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    required
                  />
                </Box>

                <Box>
                  <Text fontSize="sm" fontWeight="semibold" mb={2}>
                    Email
                  </Text>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                  />
                </Box>

                <Box>
                  <Text fontSize="sm" fontWeight="semibold" mb={2}>
                    Current Password
                  </Text>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                  />
                </Box>

              </VStack>

              <HStack gap={2} mt={4}>
                <Button
                  flex={1}
                  variant="outline"
                  onClick={editDialog.close}
                  type="button"
                >
                  Cancel
                </Button>
                <Button
                  flex={1}
                  bg="blue.400"
                  color="white"
                  fontWeight="bold"
                  type="submit"
                  loading={isUpdating}
                  _hover={{ bg: "blue.500" }}
                >
                  Save Changes
                </Button>
              </HStack>
            </VStack>
          </form>
        </CustomDialog>
      </Container>
    </Box>
  )
}