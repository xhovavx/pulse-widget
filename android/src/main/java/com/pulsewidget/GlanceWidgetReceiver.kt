package com.pulsewidget

import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.GlanceAppWidgetReceiver

/**
 * Android Jetpack Glance Receiver for the lock-screen adaptive widget.
 * Coordinates system broadcast updates, push notifications overrides (breaking news),
 * and periodic battery-safe updates (every 30-60 min).
 */
class GlanceWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = LockScreenAdaptiveWidget()
}
