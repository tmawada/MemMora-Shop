import { formatIDR } from "@/utils/utils";
import { Button, Flex, IconButton, Image, Input, Text, Box } from "@chakra-ui/react";
import { LuTrash2 } from "react-icons/lu";

export interface CartItemProps {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  onQuantityChange?: (id: number, quantity: number) => void;
  onRemove?: (id: number) => void;
}

export const CartItem = ({
  id,
  name,
  image,
  price,
  quantity,
  onQuantityChange,
  onRemove,
}: CartItemProps) => {
  return (
    <Flex
      align="center"
      bg="white"
      boxShadow="sm"
      borderRadius="lg"
      p={4}
      mb={4}
      gap={6}
    >
      <Image
        src={image}
        alt={name}
        boxSize="150px"
        objectFit="cover"
        borderRadius="md"
        border="1px solid"
        borderColor="gray.200"
      />

      <Box flex={1}>
        <Text fontWeight="bold" fontSize="lg" mb={1}>
          {name}
        </Text>
        <Text color="blue.400" fontWeight="bold" fontSize="md" mb={2}>
          {formatIDR(price)}
        </Text>
        <Flex align="center" gap={2}>
          <Text fontSize="sm" color="gray.600">
            Qty:
          </Text>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onQuantityChange?.(id, quantity - 1)}
            isDisabled={quantity <= 1}
          >
            −
          </Button>
          <Input
            type="number"
            value={quantity}
            onChange={e => onQuantityChange?.(id, Math.max(1, Number(e.target.value)))}
            w="50px"
            textAlign="center"
            size="sm"
            border="1px solid"
            borderColor="gray.300"
            min={1}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => onQuantityChange?.(id, quantity + 1)}
          >
            +
          </Button>
        </Flex>
      </Box>

      <Box textAlign="left" minW="100px">
        <Text fontWeight="bold" fontSize="md" color="gray.700">
          Total:
        </Text>
        <Text fontWeight="bold" fontSize="lg" color="blue.500">
          {formatIDR((price * quantity))}
        </Text>
      </Box>

      <IconButton
        aria-label="Remove item"
        variant={"ghost"}
        onClick={() => onRemove?.(id)}
      >
        <LuTrash2 color="red" size={20} />
      </IconButton>
    </Flex>
  );
};