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
 * Layout 3: Compact Horizontal Carousel (Slide 12)
 * Low-profile wide card with headline, social counts, and pagination dots.
 * Built for fast scanning during a 3-second wake.
 */
@Composable
fun CompactCarouselLayout(theme: OemSkin) {
    Column(
        modifier = GlanceModifier
            .fillMaxWidth()
            .background(ColorProvider(theme.surfaceBackground))
            .cornerRadius(theme.cornerRadius)
            .padding(12.dp)
    ) {
        Row(
            modifier = GlanceModifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "FAST SCAN · TECH",
                style = TextStyle(
                    color = ColorProvider(theme.primaryAccent),
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Bold
                )
            )

            Spacer(modifier = GlanceModifier.defaultWeight())

            Text(
                text = "1 of 5",
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color(0x80FFFFFF)),
                    fontSize = 9.sp
                )
            )
        }

        Spacer(modifier = GlanceModifier.height(6.dp))

        Text(
            text = "Nvidia Unveils Next Architecture with 4x Efficiency Benchmark",
            maxLines = 2,
            style = TextStyle(
                color = ColorProvider(androidx.compose.ui.graphics.Color.White),
                fontSize = 13.sp,
                fontWeight = FontWeight.Bold
            )
        )

        Spacer(modifier = GlanceModifier.height(8.dp))

        Row(
            modifier = GlanceModifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "❤ 142K  💬 1.2K",
                style = TextStyle(
                    color = ColorProvider(androidx.compose.ui.graphics.Color(0x99FFFFFF)),
                    fontSize = 10.sp
                )
            )

            Spacer(modifier = GlanceModifier.defaultWeight())

            Box(
                modifier = GlanceModifier
                    .background(ColorProvider(theme.ctaBackground))
                    .cornerRadius(12.dp)
                    .padding(horizontal = 10.dp, vertical = 4.dp)
            ) {
                Text(
                    text = "Read ›",
                    style = TextStyle(
                        color = ColorProvider(theme.ctaTextColor),
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold
                    )
                )
            }
        }
    }
}
