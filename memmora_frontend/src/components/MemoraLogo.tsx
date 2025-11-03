import { Heading, Span } from "@chakra-ui/react"

interface MemoraLogoProps {
    onClickHandle?: () => void;
}

export const MemoraLogo = ({ onClickHandle }: MemoraLogoProps) => {

    return(
        <Heading 
            size={{ base: "2xl", md: "3xl" }}
            fontWeight="800"
            letterSpacing="-0.03em"
            textAlign={"center"}
            color="blue.600"
            fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
            position="relative"
            onClick={onClickHandle}
            cursor={onClickHandle ? "pointer" : "default"}
            _hover={onClickHandle ? { opacity: 0.8 } : {}}
            transition="opacity 0.2s"
            _after={{
                content: '""',
                position: "absolute",
                bottom: "-8px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "60px",
                height: "3px",
                bgGradient: "to-r",
                gradientFrom: "blue.600",
                gradientTo: "cyan.500",
                borderRadius: "full"
            }}
        >
            Mem<Span fontWeight="400" color="cyan.500">Mora</Span><Span color="gray.700">.ID</Span>
        </Heading>
    )
}