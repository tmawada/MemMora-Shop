"use client"

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import {
  ColorModeProvider
} from "./color-mode"

import type { ThemeProviderProps } from "next-themes"

type ColorModeProviderProps = ThemeProviderProps

const customConfig = defineConfig({
  theme: {
    tokens: {
      colors: {
        blue: {
          50: {value: "#e3f2fd"},
          100: {value: "#bbdefb"},
          200: {value: "#90caf9"},
          300: {value: "#64b5f6"},
          400: {value: "#42a5f5"},
          500: {value: "#2196f3"},
          600: {value: "#1e88e5"},
          700: {value: "#1976d2"},
          800: {value: "#1565c0"},
          900: {value: "#0d47a1"},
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
