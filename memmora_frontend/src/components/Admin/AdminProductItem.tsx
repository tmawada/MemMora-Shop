import { Flex, Text, Image, IconButton } from "@chakra-ui/react"
import { LuPencil, LuTrash2 } from "react-icons/lu"
import { formatIDR } from "@/utils/utils"
import type { ProductProps } from "@/interfaces/product/product"

interface ProductItemProps {
  product: ProductProps
  onEdit: (productId: string) => void
  onDelete: (productId: string) => void
}

export const AdminProductItem = ({ product, onEdit, onDelete }: ProductItemProps) => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL

  return (
    <Flex
      p={4}
      borderRadius="md"
      border="1px solid"
      borderColor="gray.200"
      justify="space-between"
      align="center"
      transition="all 0.2s"
      _hover={{
        borderColor: "blue.300",
        boxShadow: "sm"
      }}
    >
        
      <Flex align="center" gap={4} flex={1}>
        <Flex
          w="80px"
          h="80px"
          borderRadius="md"
          overflow="hidden"
          border="1px solid"
          borderColor="gray.200"
          flexShrink={0}
        >
          <Image
            src={`${baseUrl}/${product.imgUrl}`}
            alt={product.name}
            objectFit="cover"
            w="full"
            h="full"
          />
        </Flex>

        <Flex flexDir="column" gap={1} flex={1}>
          <Text fontWeight="bold" fontSize="md">
            {product.name}
          </Text>
          <Text fontSize="sm" color="gray.600">
            Category: {product.category}
          </Text>
        </Flex>
      </Flex>

      <Flex align="center" gap={6}>
        <Text fontWeight="semibold" color="blue.500" minW="120px">
          {formatIDR(product.price)}
        </Text>

        <Flex gap={2}>
          <IconButton
            aria-label="Edit product"
            size="sm"
            variant="outline"
            colorScheme="blue"
            onClick={() => onEdit(product.id)}
          >
            <LuPencil size={16} />
          </IconButton>
          <IconButton
            aria-label="Delete product"
            size="sm"
            variant="outline"
            colorScheme="red"
            onClick={() => onDelete(product.id)}
          >
            <LuTrash2 size={16} />
          </IconButton>
        </Flex>
      </Flex>
    </Flex>
  )
}