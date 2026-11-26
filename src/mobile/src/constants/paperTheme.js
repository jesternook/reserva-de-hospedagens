import { MD3LightTheme } from "react-native-paper"
import { THEME } from "./theme"

export const paperTheme = {
    ...MD3LightTheme,
    roundness: THEME.borderRadius.md,
    colors: {
        ...MD3LightTheme.colors,
        primary: THEME.colors.primary,
        onPrimary: THEME.colors.surface,
        primaryContainer: THEME.colors.primaryLight,
        onPrimaryContainer: THEME.colors.primary,
        secondary: THEME.colors.secondary,
        onSecondary: THEME.colors.surface,
        background: THEME.colors.background,
        surface: THEME.colors.surface,
        surfaceVariant: THEME.colors.surfaceHover,
        outline: THEME.colors.border,
        outlineVariant: THEME.colors.border,
        error: THEME.colors.danger,
        errorContainer: THEME.colors.dangerBg,
    }
}