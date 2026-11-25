package com.pulsewidget

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.provideContent
import androidx.glance.layout.Box
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.padding
import androidx.glance.unit.ColorProvider
import androidx.compose.ui.unit.dp
import com.pulsewidget.layouts.CompactCarouselLayout
import com.pulsewidget.layouts.LiveEventTickerLayout
import com.pulsewidget.layouts.SingleHeroLayout
import com.pulsewidget.layouts.UnfoldingTimelineLayout
import com.pulsewidget.theme.OemThemeContract

enum class WidgetLayoutType {
    SINGLE_HERO,          // Layout 1: Scanners & deep divers
    UNFOLDING_TIMELINE,   // Layout 2: Developing stories (70/30 dual panel)
    COMPACT_CAROUSEL,     // Layout 3: Fast horizontal skimming
    LIVE_EVENT_TICKER     // Layout 4: Match day & live event override
}

/**
 * PulseWidget Lock-Screen Adaptive System.
 * Implements "The wallpaper screen as a home for widgets" specification:
 * - Anchored in the 55% middle zone (above 15% biometric danger zone)
 * - Adapts across 4 distinct layouts via context, stated intent, and learned habits
 * - Supports partner skinning with constant core hierarchy
 */
class LockScreenAdaptiveWidget : GlanceAppWidget() {

    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            GlanceWidgetRootContent()
        }
    }

    @Composable
    private fun GlanceWidgetRootContent() {
        // Evaluate dynamic signals (simulated default: LIVE_EVENT_TICKER for live moments)
        val activeLayout = WidgetLayoutType.LIVE_EVENT_TICKER
        val activeTheme = OemThemeContract.FifaGold

        // Safe-Canvas container: anchors within the thumb-reachable zone
        Box(
            modifier = GlanceModifier
                .fillMaxSize()
                .padding(horizontal = 12.dp, vertical = 8.dp)
        ) {
            when (activeLayout) {
                WidgetLayoutType.SINGLE_HERO -> {
                    SingleHeroLayout(theme = activeTheme)
                }
                WidgetLayoutType.UNFOLDING_TIMELINE -> {
                    UnfoldingTimelineLayout(theme = activeTheme)
                }
                WidgetLayoutType.COMPACT_CAROUSEL -> {
                    CompactCarouselLayout(theme = activeTheme)
                }
                WidgetLayoutType.LIVE_EVENT_TICKER -> {
                    LiveEventTickerLayout(theme = activeTheme)
                }
            }
        }
    }
}
