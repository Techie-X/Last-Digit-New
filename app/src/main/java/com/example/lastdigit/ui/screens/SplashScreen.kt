package com.example.lastdigit.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.lastdigit.ui.theme.NavyPrimary
import com.example.lastdigit.ui.theme.OrangePrimary
import kotlinx.coroutines.delay

@Composable
fun SplashScreen(
    onSplashFinished: () -> Unit
) {
    LaunchedEffect(key1 = true) {
        delay(1500)
        onSplashFinished()
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(NavyPrimary)
            .testTag("splash_screen"),
        contentAlignment = Alignment.Center
    ) {
        // Orange Bullseye Target Logo ONLY
        Canvas(
            modifier = Modifier
                .size(140.dp)
                .testTag("splash_logo")
        ) {
            val center = Offset(size.width / 2f, size.height / 2f)
            val radius = size.width / 2f

            // Outer Orange Circle
            drawCircle(color = OrangePrimary, radius = radius, center = center)

            // Concentric White Rings
            drawCircle(color = Color.White, radius = radius * 0.72f, center = center, style = Stroke(width = 6f))
            drawCircle(color = Color.White, radius = radius * 0.50f, center = center, style = Stroke(width = 6f))

            // Crosshairs
            drawLine(
                color = Color.White,
                start = Offset(center.x, center.y - radius * 0.90f),
                end = Offset(center.x, center.y + radius * 0.90f),
                strokeWidth = 6f
            )
            drawLine(
                color = Color.White,
                start = Offset(center.x - radius * 0.90f, center.y),
                end = Offset(center.x + radius * 0.90f, center.y),
                strokeWidth = 6f
            )

            // Center White Dot
            drawCircle(color = Color.White, radius = radius * 0.16f, center = center)
        }
    }
}
