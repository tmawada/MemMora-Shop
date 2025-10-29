import { CustomDialog } from "@/components/CustomDialog"
import { AddProductForm } from "@/components/Shop/AddProductForm"
import { useDialog } from "@/hooks/useDialog";
import { Button, Flex  } from "@chakra-ui/react"

export const AdminCartPage = () => {

    const addDialog = useDialog();

    const handleAddItemSuccess = async () => {
        addDialog.close();
        // await refetch();
    };

    return(
        <Flex>
            Cart Page

            <Button
                onClick={addDialog.open}
            >
                Add Item
            </Button>

            <CustomDialog
                isOpen={addDialog.isOpen}
                onClose={addDialog.close}
            >
                <AddProductForm onSuccess={handleAddItemSuccess}/>
            </CustomDialog>

        </Flex>
    )

}