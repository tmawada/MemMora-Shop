import { Accordion, Span } from "@chakra-ui/react";
import type React from "react";

interface CustomAccordionProps{
    title: string;
    children: React.ReactNode;
    defaultOpen ?: boolean;
}

export function CustomAccordion({title, children, defaultOpen = false}: CustomAccordionProps){
    return (
    <Accordion.Root w={"full"} multiple defaultValue={defaultOpen ? ["accordion-item"] : []} >
        <Accordion.Item value="accordion-item">
          <Accordion.ItemTrigger>
            <Span flex="1" fontWeight={"bold"}>{title}</Span>
            <Accordion.ItemIndicator />
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>{children}</Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item>
    </Accordion.Root>
  )
}