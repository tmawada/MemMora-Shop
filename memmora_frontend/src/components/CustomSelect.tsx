import { createListCollection, Flex, Select, Text } from "@chakra-ui/react";
import { Portal } from "@chakra-ui/react";
import { useEffect } from "react";

export interface CustomSelectProps {
    options: { label: string; value: string }[];
    placeholder?: string;
    label?: string;
    onValueChange?: (value: string) => void;
    value?: string;
    size?: "sm" | "md" | "lg";
    width?: string;
    useFirstAsDefault?: boolean; 
    backgroundColor?: string;
    error?: string;
}

export const CustomSelect = ({
    options,
    placeholder = "Select an option",
    label = "",
    onValueChange,
    value,
    size = "sm",
    width = "",
    useFirstAsDefault = true,
    backgroundColor = "",
    error
}: CustomSelectProps) => {
    const collection = createListCollection({
        items: options,
    });

    const getDefaultValue = () => {
        if (value) return [value];
        if (useFirstAsDefault && options.length > 0) {
            return [options[0].value];
        }
        return [];
    };

    const handleValueChange = (details: any) => {
        const selectedValue = details.value[0];
        onValueChange?.(selectedValue);
    };

    useEffect(() => {
        if (!value && useFirstAsDefault && options.length > 0 && onValueChange) {
            onValueChange(options[0].value);
        }
    }, [options, value, useFirstAsDefault]);

    return (
        <Flex
            direction="column"
            width={width || "full"}
            gap={2}
        >
            <Select.Root 
                variant={"outline"}
                collection={collection} 
                size={size} 
                width={width}
                maxWidth={"900px"}
                value={getDefaultValue()}
                onValueChange={handleValueChange}
                borderColor="blue.200"
                _focus={{ borderColor: "blue.400" }}
            >
                <Select.HiddenSelect />
                {label && 
                <Select.Label>
                    {label}
                </Select.Label>}
                <Select.Control>
                    <Select.Trigger
                        backgroundColor={backgroundColor}
                        paddingY={1}
                        outlineWidth={0.5}
                        borderWidth={0}
                        outlineStyle={"solid"}
                        outlineColor={"blackAlpha.200"}>
                        <Select.ValueText 
                            placeholder={
                                useFirstAsDefault && options.length > 0 
                                    ? options[0].label 
                                    : placeholder
                            } 
                        />
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                        <Select.Indicator />
                    </Select.IndicatorGroup>
                </Select.Control>
                <Portal>
                    <Select.Positioner zIndex={10000}>
                        <Select.Content zIndex={10000}>
                            {options.map((option) => (
                                <Select.Item
                                    item={option} key={option.value}>
                                    {option.label}
                                    <Select.ItemIndicator />
                                </Select.Item>
                            ))}
                        </Select.Content>
                    </Select.Positioner>
                </Portal>
            </Select.Root>

            {error && 
                <Text color="red.100" fontSize="sm">
                    {error}
                </Text>
            }
        </Flex>
    );
};