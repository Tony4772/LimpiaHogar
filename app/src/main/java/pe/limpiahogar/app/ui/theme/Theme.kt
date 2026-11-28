package pe.limpiahogar.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

object LimpiaColors {
    val Primary = Color(0xFF006948)
    val PrimaryContainer = Color(0xFF00855D)
    val PrimaryFixed = Color(0xFF85F8C4)
    val PrimaryFixedDim = Color(0xFF68DBA9)
    val OnPrimary = Color(0xFFFFFFFF)
    val OnPrimaryContainer = Color(0xFFF5FFF7)
    val OnPrimaryFixed = Color(0xFF002114)
    val OnPrimaryFixedVariant = Color(0xFF005137)

    val Secondary = Color(0xFF565E74)
    val SecondaryContainer = Color(0xFFDAE2FD)
    val SecondaryFixed = Color(0xFFDAE2FD)
    val OnSecondary = Color(0xFFFFFFFF)
    val OnSecondaryContainer = Color(0xFF5C647A)
    val OnSecondaryFixed = Color(0xFF131B2E)

    val Tertiary = Color(0xFF825100)
    val TertiaryContainer = Color(0xFFA36700)
    val TertiaryFixed = Color(0xFFFFDDB8)
    val TertiaryFixedDim = Color(0xFFFFB95F)
    val OnTertiary = Color(0xFFFFFFFF)
    val OnTertiaryFixed = Color(0xFF2A1700)
    val OnTertiaryFixedVariant = Color(0xFF653E00)

    val Surface = Color(0xFFF8F9FF)
    val SurfaceContainerLowest = Color(0xFFFFFFFF)
    val SurfaceContainerLow = Color(0xFFEFF4FF)
    val SurfaceContainer = Color(0xFFE5EEFF)
    val SurfaceContainerHigh = Color(0xFFDCE9FF)
    val SurfaceContainerHighest = Color(0xFFD3E4FE)
    val SurfaceVariant = Color(0xFFD3E4FE)
    val OnSurface = Color(0xFF0B1C30)
    val OnSurfaceVariant = Color(0xFF3D4A42)
    val Outline = Color(0xFF6D7A72)
    val OutlineVariant = Color(0xFFBCCAC0)

    val InverseSurface = Color(0xFF213145)
    val InverseOnSurface = Color(0xFFEAF1FF)
    val InversePrimary = Color(0xFF68DBA9)

    val Error = Color(0xFFBA1A1A)
    val ErrorContainer = Color(0xFFFFDAD6)
    val OnError = Color(0xFFFFFFFF)
    val OnErrorContainer = Color(0xFF93000A)
}

private val LightColorScheme = lightColorScheme(
    primary = LimpiaColors.Primary,
    onPrimary = LimpiaColors.OnPrimary,
    primaryContainer = LimpiaColors.PrimaryContainer,
    onPrimaryContainer = LimpiaColors.OnPrimaryContainer,
    secondary = LimpiaColors.Secondary,
    onSecondary = LimpiaColors.OnSecondary,
    secondaryContainer = LimpiaColors.SecondaryContainer,
    onSecondaryContainer = LimpiaColors.OnSecondaryContainer,
    tertiary = LimpiaColors.Tertiary,
    onTertiary = LimpiaColors.OnTertiary,
    tertiaryContainer = LimpiaColors.TertiaryContainer,
    onTertiaryContainer = LimpiaColors.OnTertiaryFixed,
    background = LimpiaColors.Surface,
    onBackground = LimpiaColors.OnSurface,
    surface = LimpiaColors.Surface,
    onSurface = LimpiaColors.OnSurface,
    surfaceVariant = LimpiaColors.SurfaceContainerLow,
    onSurfaceVariant = LimpiaColors.OnSurfaceVariant,
    outline = LimpiaColors.Outline,
    outlineVariant = LimpiaColors.OutlineVariant,
    error = LimpiaColors.Error,
    onError = LimpiaColors.OnError,
    errorContainer = LimpiaColors.ErrorContainer,
    onErrorContainer = LimpiaColors.OnErrorContainer
)

private val LimpiaTypography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 26.sp,
        lineHeight = 34.sp
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 22.sp,
        lineHeight = 30.sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 18.sp,
        lineHeight = 24.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 15.sp,
        lineHeight = 20.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 15.sp,
        lineHeight = 22.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    bodySmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 12.sp,
        lineHeight = 16.sp
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 12.sp,
        lineHeight = 16.sp
    ),
    labelSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 10.sp,
        lineHeight = 14.sp
    )
)

@Composable
fun LimpiaHogarTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = LightColorScheme,
        typography = LimpiaTypography,
        content = content
    )
}
