import {
  Dialog,
  Portal,
} from "@chakra-ui/react";

interface CustomDialogProps {
  title?: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
  width?: string;
  padding?: number;
}

export const CustomDialog = ({ 
//   title,
  isOpen, 
  onClose, 
  children,
  maxWidth = "500px",
  width = "90vw",
  padding = 0
}: CustomDialogProps) => {
  return (
    <Dialog.Root 
      open={isOpen} 
      onOpenChange={(e) => !e.open && onClose()}
      placement="center"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content 
            maxWidth={maxWidth} 
            width={width}
            padding={padding}
            overflow="hidden"
          >
            {/* <Dialog.Header >
                <Dialog.Title h={0}>{title}</Dialog.Title>
            </Dialog.Header> */}
            <Dialog.Body p={10} w={"full"}>
                {children}
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};