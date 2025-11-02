"use client"

import type { InputProps } from "@chakra-ui/react"
import {
  Box,
  Field,
  Input,
  defineStyle,
  useControllableState,
} from "@chakra-ui/react"
import { useState } from "react"

interface FloatingLabelInputProps extends InputProps {
  label: React.ReactNode
  value?: string | undefined
  defaultValue?: string | undefined
  onValueChange?: ((value: string) => void) | undefined
  error?: string
}

export const FloatingLabelInput = (props: FloatingLabelInputProps) => {
  const { label, onValueChange, value, defaultValue = "", error, ...rest } = props

  const [inputState, setInputState] = useControllableState({
    defaultValue,
    onChange: onValueChange,
    value,
  })

  const [focused, setFocused] = useState(false)
  const shouldFloat = inputState.length > 0 || focused

  return (
    <Field.Root invalid={!!error}>
      <Box pos="relative" w="full">
        <Input
          {...rest}
          onFocus={(e) => {
            props.onFocus?.(e)
            setFocused(true)
          }}
          onBlur={(e) => {
            props.onBlur?.(e)
            setFocused(false)
          }}
          onChange={(e) => {
            props.onChange?.(e)
            setInputState(e.target.value)
          }}
          value={inputState}
          data-float={shouldFloat || undefined}
          borderColor={error ? "red.500" : "gray.300"}
          _focus={{
            borderColor: error ? "red.500" : "blue.400",
            borderWidth: 2
          }}
        />
        <Field.Label css={floatingStyles} data-float={shouldFloat || undefined}>
          {label}
        </Field.Label>
      </Box>
      {error && <Field.ErrorText>{error}</Field.ErrorText>}
    </Field.Root>
  )
}

const floatingStyles = defineStyle({
  pos: "absolute",
  bg: "bg",
  px: "0.5",
  top: "2.5",
  insetStart: "3",
  fontWeight: "normal",
  pointerEvents: "none",
  transition: "position",
  color: "fg.muted",
  fontSize: "sm",
  "&[data-float]": {
    top: "-3",
    insetStart: "2",
    color: "fg",
    fontSize: "xs",
  },
})
