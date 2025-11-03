// Note: extendTheme is not available in @chakra-ui/react v3
// This file is kept for reference but not currently used
// Theme configuration is now done in src/components/ui/provider.tsx

export const theme = {
  colors: {
    primary: {
      50: "#e3f2fd",
      100: "#bbdefb",
      200: "#90caf9",
      300: "#64b5f6",
      400: "#42a5f5",
      500: "#2196f3",
      600: "#1e88e5",
      700: "#1976d2",
      800: "#1565c0",
      900: "#0d47a1",
    },
    brand: {
      primary: "#42a5f5",
      secondary: "#f5f5f5",
      accent: "#42a5f5",
    },
  },
  fonts: {
    body: `'Geist', sans-serif`,
    heading: `'Geist', sans-serif`,
    mono: `'Geist Mono', monospace`,
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: "blue",
      },
      variants: {
        solid: {
          bg: "primary.400",
          color: "white",
          _hover: {
            bg: "primary.500",
          },
        },
      },
    },
    Input: {
      defaultProps: {
        focusBorderColor: "primary.400",
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "lg",
          boxShadow: "sm",
        },
      },
    },
  },
  styles: {
    global: {
      body: {
        bg: "white",
        color: "#1a1a1a",
      },
    },
  },
}
