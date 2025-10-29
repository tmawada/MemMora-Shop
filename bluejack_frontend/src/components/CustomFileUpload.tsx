import { Box, FileUpload, Flex, Icon, Text } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import { LuUpload } from "react-icons/lu";

interface CustomFileUploadProps {
  onFileChange?: (files: File[]) => void;
  maxFiles?: number;
  maxFileSize?: number;
  acceptedFileTypes?: string[];
  label?: string;
  description?: string;
  error?: string;
  single?: boolean;
  resetKey?: string | number;
  initialFiles?: File[];
}

export const CustomFileUpload = ({
  onFileChange,
  maxFiles = 10,
  maxFileSize = 5 * 1024 * 1024,
  acceptedFileTypes = [".png", ".jpg", ".jpeg"],
  label = "Drag and drop files here",
  description = ".png, .jpg up to 5MB",
  error,
  single = false,
  resetKey,
  initialFiles = [],
}: CustomFileUploadProps) => {

  const effectiveMaxFiles = single ? 1 : maxFiles;

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const loadedResetKey = useRef<string | number | undefined>(undefined);

  // Inject initial files into FileUpload component
  useEffect(() => {
    if (initialFiles.length > 0 && loadedResetKey.current !== resetKey) {
           // Use setTimeout to ensure FileUpload component is mounted and ready
     setTimeout(() => {
       const dataTransfer = new DataTransfer();
       initialFiles.forEach(file => {
         dataTransfer.items.add(file);
       });

       const hiddenInput = fileInputRef.current || document.querySelector<HTMLInputElement>('input[type="file"]');
       if (hiddenInput) {
         console.log("Setting files on hidden input:", initialFiles);
         hiddenInput.files = dataTransfer.files;
         
         // Trigger multiple events to ensure FileUpload catches it
         const changeEvent = new Event('change', { bubbles: true });
         hiddenInput.dispatchEvent(changeEvent);
         
         // Also trigger input event
         const inputEvent = new Event('input', { bubbles: true });
         hiddenInput.dispatchEvent(inputEvent);
         
         loadedResetKey.current = resetKey;
         console.log("Files set successfully, count:", hiddenInput.files?.length);
       } else {
         console.error("Hidden input not found");
       }
     }, 100)
    }
  }, [initialFiles, resetKey]);

  const handleFileChange = (details: any) => {
    const files: File[] = details.acceptedFiles || [];

    if (onFileChange) {
      onFileChange(files);
    }
  };

  return (
    <Box width="full">
      <FileUpload.Root 
        maxW="full" 
        alignItems="stretch" 
        maxFiles={maxFiles}
        key={resetKey ?? "reusable-file-upload-default"}
        onFileChange={handleFileChange}
        accept={acceptedFileTypes.join(",")}
      >
        <FileUpload.HiddenInput ref={fileInputRef}/>

        <FileUpload.Context>
          {({ acceptedFiles }) => (
            <>
              {acceptedFiles.length < effectiveMaxFiles && (
                <FileUpload.Dropzone
                  borderColor={error ? "red.500" : "gray.200"}
                  _hover={{
                      borderColor: error ? "red.600" : "blue.400",
                      bg: error ? "red.50" : "blue.50"
                  }}
                  h="150px"
                  minH="150px"
                  maxH="150px"
                >
                  <Icon size="xl" color={error ? "red.500" : "fg.muted"}>
                    <LuUpload />
                  </Icon>
                  <FileUpload.DropzoneContent>
                    <Text fontWeight="medium">{label}</Text>
                    <Text color="fg.muted" fontSize="sm">{description}</Text>
                  </FileUpload.DropzoneContent>
                </FileUpload.Dropzone>
              )}

              <FileUpload.ItemGroup>
                {acceptedFiles.map((file: File, idx: number) => (
                  <FileUpload.Item
                    key={`${resetKey}-${idx}-${file.name}`}
                    file={file}
                  >
                    <Flex flexDir={"column"} w={"full"} alignItems={"center"} justifyContent={"center"}>
                      {/* <FileUpload.ItemPreview type="image/*" width={"full"} >
                        <FileUpload.ItemPreviewImage />
                      </FileUpload.ItemPreview> */}
                      <Box flex="0 0 auto" w={"full"}  overflow="hidden" borderRadius="md">
                       <FileUpload.ItemPreview type="image/*" width="full" >
                          <FileUpload.ItemPreviewImage style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </FileUpload.ItemPreview>
                      </Box>
                      <FileUpload.ItemName />
                      <FileUpload.ItemSizeText />
                    </Flex>
                    <FileUpload.ItemDeleteTrigger />
                  </FileUpload.Item>
                ))}
              </FileUpload.ItemGroup>
            </>
          )}
        </FileUpload.Context>
      </FileUpload.Root>

      {error && (
        <Text fontSize="sm" color="red.500" mt={2}>
          {error}
        </Text>
      )}
    </Box>
  );
};