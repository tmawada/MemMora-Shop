"use client"

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "./color-mode"

const customConfig = defineConfig({
  theme: {
    tokens: {
      colors: {
        blue: {
          50: { value: "#DAF6FF" },
          100: { value: "#00A9E2" }, 
          200: { value: "#0096c7" },
          300: { value: "#0077a6" },
          400: { value: "#005985" },
          500: { value: "#003a64" },
          600: { value: "#002843" },
          700: { value: "#001622" },
          800: { value: "#000a11" },
          900: { value: "#000408" },
          950: { value: "#000204" },
        },
        red: {
          50: { value: "#FFE3E3" },
          100: { value: "#B80000" },
          200: { value: "#E60023" },
        },
        orange: {
          50: { value: "#FFF4E5" },
          100: { value: "#E27900" }
        },
        gray: {
          50: { value: "#FAFAFA" },
          100: { value: "#F5F5F5" },
        }
      },
      fonts: {
        body: { value: "Inter, sans-serif" },
        heading: { value: "Inter, sans-serif" },
      },
    },
    semanticTokens: {
      colors: {
        blue: {
          solid: { value: "{colors.blue.100}" },
          contrast: { value: "{colors.blue.50}" },
          fg: { value: "{colors.blue.300}" },
          muted: { value: "{colors.blue.50}" },
          subtle: { value: "{colors.blue.100}" },
          emphasized: { value: "{colors.blue.200}" },
          focusRing: { value: "{colors.blue.100}" },
        },
      },
    },
  }
});

const system = createSystem(defaultConfig, customConfig);

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider {...props}/>
    </ChakraProvider>
  )
}
