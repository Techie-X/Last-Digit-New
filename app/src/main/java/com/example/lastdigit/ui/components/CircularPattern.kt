package com.example.lastdigit.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.sp

@Composable
fun CircularPattern(
    modifier: Modifier = Modifier
) {
    val textMeasurer = rememberTextMeasurer()

    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .aspectRatio(1f)
    ) {
        val center = Offset(size.width / 2f, size.height / 2f)
        val baseRadius = size.width / 10f

        // 1. Concentric circles (10 rings)
        for (i in 0 until 10) {
            val r = baseRadius + i * (size.width / 22f)
            drawCircle(
                color = Color(0xFFE0E0E0),
                radius = r,
                center = center,
                style = androidx.compose.ui.graphics.drawscope.Stroke(width = 2f)
            )
        }

        // Calculate points
        val points = mutableMapOf<Int, Offset>()

        // Inner circle (0-9)
        val innerRadius = baseRadius
        for (i in 0 until 10) {
            val angle = (i / 10f) * 2f * Math.PI - Math.PI / 2f
            val x = center.x + innerRadius * Math.cos(angle).toFloat()
            val y = center.y + innerRadius * Math.sin(angle).toFloat()
            points[i] = Offset(x, y)
        }

        // Outer concentric rings (10-99)
        for (ring in 0 until 9) {
            val radius = baseRadius + (ring + 1) * (size.width / 22f)
            val startNum = 10 + ring * 10
            for (i in 0 until 10) {
                val currentNum = startNum + i
                if (currentNum > 99) break
                val angle = (i / 10f) * 2f * Math.PI - Math.PI / 2f
                val x = center.x + radius * Math.cos(angle).toFloat()
                val y = center.y + radius * Math.sin(angle).toFloat()
                points[currentNum] = Offset(x, y)
            }
        }

        // Blue connections for diamond pattern
        val blueConnections = listOf(
            Pair(9, 0),
            Pair(0, 6),
            Pair(6, 3),
            Pair(3, 0),
            Pair(9, 3)
        )

        for ((from, to) in blueConnections) {
            val p1 = points[from]
            val p2 = points[to]
            if (p1 != null && p2 != null) {
                drawLine(
                    color = Color(0xFF0000FF),
                    start = p1,
                    end = p2,
                    strokeWidth = 3f,
                    cap = StrokeCap.Round
                )
            }
        }

        // Red connections for X pattern
        val redConnections = listOf(
            Pair(9, 6),
            Pair(3, 6)
        )

        for ((from, to) in redConnections) {
            val p1 = points[from]
            val p2 = points[to]
            if (p1 != null && p2 != null) {
                drawLine(
                    color = Color(0xFFFF0000),
                    start = p1,
                    end = p2,
                    strokeWidth = 4f,
                    cap = StrokeCap.Round
                )
            }
        }

        // Draw Numbers
        for ((num, offset) in points) {
            val text = num.toString().padStart(2, '0')
            val isInner = num < 10
            val style = TextStyle(
                fontSize = if (isInner) 13.sp else 9.sp,
                fontWeight = if (isInner) FontWeight.Bold else FontWeight.Normal,
                color = if (isInner) Color.Black else Color(0xFF333333)
            )
            val measuredText = textMeasurer.measure(text, style)
            drawText(
                textMeasurer = textMeasurer,
                text = text,
                style = style,
                topLeft = Offset(
                    offset.x - measuredText.size.width / 2f,
                    offset.y - measuredText.size.height / 2f
                )
            )
        }
    }
}
