package com.pulsewidget.theme

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * Slide 8: "Constant core, flexible partner skin"
 * - Constant: safe-zone boundaries, hierarchy (title, 2-line snippet, CTA), minimum font size
 * - Flexible: OEM brand accents, neon glow, badges, CTA button accents
 */
data class OemSkin(
    val brandName: String,
    val primaryAccent: Color,
    val surfaceBackground: Color,
    val borderColor: Color,
    val badgeBackground: Color,
    val badgeTextColor: Color,
    val ctaBackground: Color,
    val ctaTextColor: Color,
    val cornerRadius: Dp
)

object OemThemeContract {
    val FifaGold = OemSkin(
        brandName = "FIFA World Cup",
        primaryAccent = Color(0xFFFBBF24),
        surfaceBackground = Color(0xF20F172A),
        borderColor = Color(0xFFF59E0B),
        badgeBackground = Color(0xFFB45309),
        badgeTextColor = Color(0xFF000000),
        ctaBackground = Color(0xFFFBBF24),
        ctaTextColor = Color(0xFF000000),
        cornerRadius = 20.dp
    )

    val SamsungOneUI = OemSkin(
        brandName = "Samsung Galaxy",
        primaryAccent = Color(0xFF3B82F6),
        surfaceBackground = Color(0xF21E293B),
        borderColor = Color(0x663B82F6),
        badgeBackground = Color(0x333B82F6),
        badgeTextColor = Color(0xFF93C5FD),
        ctaBackground = Color(0xFF2563EB),
        ctaTextColor = Color(0xFFFFFFFF),
        cornerRadius = 24.dp
    )

    val NeutralFallback = OemSkin(
        brandName = "Neutral OEM",
        primaryAccent = Color(0xFF94A3B8),
        surfaceBackground = Color(0xF21E293B),
        borderColor = Color(0x33FFFFFF),
        badgeBackground = Color(0x22FFFFFF),
        badgeTextColor = Color(0xFFE2E8F0),
        ctaBackground = Color(0x26FFFFFF),
        ctaTextColor = Color(0xFFFFFFFF),
        cornerRadius = 20.dp
    )
}
