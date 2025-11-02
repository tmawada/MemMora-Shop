// import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Box, Flex } from "@chakra-ui/react";
import { Outlet } from "react-router";

export const DefaultLayout = () => {
    return (

        <Flex 
            w={"full"}
            direction="column" 
            minHeight="100vh"
            color={"blackAlpha.700"}
        >
            <Navbar />
            <Box flex={1}>
                <Outlet />
            </Box>
            <Footer />
        </Flex>
    );
}