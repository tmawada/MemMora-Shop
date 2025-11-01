import { Flex, Text } from "@chakra-ui/react"

interface AdminStatCardProps {
  icon: React.ReactNode
  title: string
  value: string | number
  color: string
  bgColor: string
}

export const AdminStatCard = ({ icon, title, value, color, bgColor }: AdminStatCardProps) => (
  <Flex
    w="full" // ✅ Add this to make card take full width
    flexDir="column"
    bg="white"
    p={6}
    borderRadius="lg"
    border="1px solid"
    borderColor="gray.200"
    transition="all 0.2s"
    _hover={{
      borderColor: color,
      boxShadow: "md"
    }}
  >
    <Flex justify="space-between" align="start" mb={4}>
      <Flex
        w="48px"
        h="48px"
        borderRadius="md"
        bg={bgColor}
        align="center"
        justify="center"
        color={color}
      >
        {icon}
      </Flex>
    </Flex>
    <Text fontSize="sm" color="gray.600" mb={1}>
      {title}
    </Text>
    <Text fontSize="2xl" fontWeight="bold" color="gray.900">
      {value}
    </Text>
  </Flex>
)