package com.pulsewidget.layouts

import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.GlanceModifier
import androidx.glance.action.clickable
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
 * Layout 1: Single Dynamic Hero Card (Slide 10)
 * 16:9 visual header, bold headline, 2-line snippet, "Read 2 min >" CTA.
 * Serves deep divers with 15% peek edge for horizontal swiping.
 */
@Composable
fun SingleHeroLayout(theme: OemSkin) {
    Column(
        modifier = GlanceModifier
            .fillMaxWidth()
            .background(ColorProvider(theme.surfaceBackground))
            .cornerRadius(theme.cornerRadius)
            .padding(14.dp)
    ) {
        // Tag / Category
        Text(
            text = "DEEP DIVE · TECHNOLOGY",
            style = TextStyle(
                color = ColorProvider(theme.primaryAccent),
                fontSize = 10.sp,
                fontWeight = FontWeight.Bold
            )
        )

        Spacer(modifier = GlanceModifier.height(6.dp))

        // Headline
        Text(
            text = "Why Quantum Computing Finally Broke Through the Error Wall",
            maxLines = 2,
            style = TextStyle(
                color = ColorProvider(androidx.compose.ui.graphics.Color.White),
                fontSize = 14.sp,
                fontWeight = FontWeight.Bold
            )
        )

        Spacer(modifier = GlanceModifier.height(4.dp))

        // 2-line body snippet
        Text(
            text = "New topological braiding techniques allow error correction at room temperature.",
            maxLines = 2,
            style = TextStyle(
                color = ColorProvider(androidx.compose.ui.graphics.Color(0xB3FFFFFF)),
                fontSize = 12.sp
            )
        )

        Spacer(modifier = GlanceModifier.height(10.dp))

        // Action CTA Row
        Row(
            modifier = GlanceModifier.fillMaxWidth(),
            horizontalAlignment = Alignment.End
        ) {
            Box(
                modifier = GlanceModifier
                    .background(ColorProvider(theme.ctaBackground))
                    .cornerRadius(16.dp)
                    .padding(horizontal = 12.dp, vertical = 6.dp)
            ) {
                Text(
                    text = "Read 2 min ›",
                    style = TextStyle(
                        color = ColorProvider(theme.ctaTextColor),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold
                    )
                )
            }
        }
    }
}
