package com.pulsewidget.layouts

import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.GlanceModifier
import androidx.glance.action.clickable
import androidx.glance.appwidget.action.actionRunCallback
import androidx.glance.appwidget.action.actionStartActivity
import androidx.glance.appwidget.cornerRadius
import androidx.glance.background
import androidx.glance.layout.*
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.glance.unit.ColorProvider
import com.pulsewidget.theme.OemSkin

/**
 * Layout 4: Live Event and Sports Ticker (Slide 13 & 22)
 * Flagship live score experience.
 * - Scoreboard strip (ARG 4:1 ESP)
 * - LIVE minute status (89')
 * - Looping clip / headline
 * - Events feed icons (Goals, Cards, VAR)
 * - Tappable score for betting odds reveal
 */
@Composable
fun LiveEventTickerLayout(theme: OemSkin) {
    Column(
        modifier = GlanceModifier
            .fillMaxWidth()
            .background(ColorProvider(theme.surfaceBackground))
            .cornerRadius(theme.cornerRadius)
            .padding(10.dp)
    ) {
        // Top Scoreboard Strip
        Row(
            modifier = GlanceModifier
                .fillMaxWidth()
                .background(ColorProvider(androidx.compose.ui.graphics.Color(0xFF020617)))
                .cornerRadius(12.dp)
                .padding(horizontal = 8.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Tournament & Branding
            Text(
                text = "🏆 FIFA WORLD CUP",
                style = TextStyle(
                    color = ColorProvider(theme.primaryAccent),
                    fontSize = 10.sp,
                    fontWeight = FontWeight.Bold
                )
            )

            Spacer(modifier = GlanceModifier.defaultWeight())

            // Live Score Tappable Unit
            Row(
                modifier = GlanceModifier
                    .background(ColorProvider(androidx.compose.ui.graphics.Color(0x33FFFFFF)))
                    .cornerRadius(8.dp)
                    .padding(horizontal = 6.dp, vertical = 2.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "ARG 4 : 1 ESP",
                    style = TextStyle(
                        color = ColorProvider(androidx.compose.ui.graphics.Color.White),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold
                    )
                )
            }

            Spacer(modifier = GlanceModifier.defaultWeight())

            // Minute Tracker Badge
            Box(
                modifier = GlanceModifier
                    .background(ColorProvider(androidx.compose.ui.graphics.Color(0xFFDC2626)))
                    .cornerRadius(6.dp)
                    .padding(horizontal = 4.dp, vertical = 2.dp)
            ) {
                Text(
                    text = "89'",
                    style = TextStyle(
                        color = ColorProvider(androidx.compose.ui.graphics.Color.White),
                        fontSize = 9.sp,
                        fontWeight = FontWeight.Bold
                    )
                )
            }
        }

        Spacer(modifier = GlanceModifier.height(8.dp))

        // Headline & Event Highlights
        Text(
            text = "MESSI DOES IT AGAIN: HAT-TRICK. WORLD CUP ARGENTINA",
            maxLines = 2,
            style = TextStyle(
                color = ColorProvider(androidx.compose.ui.graphics.Color.White),
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold
            )
        )

        Spacer(modifier = GlanceModifier.height(4.dp))

        // Events Feed summary
        Text(
            text = "87' 🟥 Enzo Red Card  |  76' ⚽ Messi Goal  |  64' 🟨 Gavi",
            maxLines = 1,
            style = TextStyle(
                color = ColorProvider(androidx.compose.ui.graphics.Color(0xB3FFFFFF)),
                fontSize = 10.sp
            )
        )

        Spacer(modifier = GlanceModifier.height(8.dp))

        // CTA Watch Now
        Row(
            modifier = GlanceModifier.fillMaxWidth(),
            horizontalAlignment = Alignment.End
        ) {
            Box(
                modifier = GlanceModifier
                    .background(ColorProvider(theme.ctaBackground))
                    .cornerRadius(14.dp)
                    .padding(horizontal = 12.dp, vertical = 5.dp)
            ) {
                Text(
                    text = "WATCH NOW ▶",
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
