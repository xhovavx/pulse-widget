package com.pulsewidget.layouts

import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.GlanceModifier
import androidx.glance.appwidget.cornerRadius
import androidx.glance.background
import androidx.glance.layout.*
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.glance.unit.ColorProvider
import com.pulsewidget.theme.OemSkin

/**
 * Layout 2: Unfolding Story Timeline (Slide 11)
 * 70/30 split. Main 70% panel features the latest update & media.
 * Side 30% panel shows timestamped milestones.
 */
@Composable
fun UnfoldingTimelineLayout(theme: OemSkin) {
    Row(
        modifier = GlanceModifier
            .fillMaxWidth()
            .height(180.dp)
            .background(ColorProvider(theme.surfaceBackground))
            .cornerRadius(theme.cornerRadius)
            .padding(10.dp)
    ) {
        // 70% Main Panel: Latest Update
        Column(
            modifier = GlanceModifier
                .defaultWeight()
                .fillMaxHeight()
                .padding(end = 8.dp)
        ) {
            Text(
                text = "BREAKING · STARSHIP",
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color(0xFFEF4444)),
                    fontSize = 10.sp,
                    fontWeight = FontWeight.Bold
                )
            )

            Spacer(modifier = GlanceModifier.height(4.dp))

            Text(
                text = "Orbital Catch Mechanism Test Verified at Starbase",
                maxLines = 2,
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color.White),
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Bold
                )
            )

            Spacer(modifier = GlanceModifier.height(4.dp))

            Text(
                text = "Mechanical arms successfully caught the Super Heavy booster upon descent.",
                maxLines = 2,
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color(0xCCFFFFFF)),
                    fontSize = 11.sp
                )
            )
        }

        // 30% Side Panel: Timeline Milestones
        Column(
            modifier = GlanceModifier
                .width(90.dp)
                .fillMaxHeight()
                .background(ColorProvider(androidx.compose.ui.graphics.Color(0x33000000)))
                .cornerRadius(12.dp)
                .padding(6.dp)
        ) {
            Text(
                text = "TIMELINE",
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color(0x80FFFFFF)),
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Bold
                )
            )

            Spacer(modifier = GlanceModifier.height(4.dp))

            Text(
                text = "2m ago: Tower catch",
                style = TextStyle(
                    color = ColorProvider(theme.primaryAccent),
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Medium
                )
            )

            Spacer(modifier = GlanceModifier.height(2.dp))

            Text(
                text = "9m ago: Landing burn",
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color(0xCCFFFFFF)),
                    fontSize = 9.sp
                )
            )
        }
    }
}
