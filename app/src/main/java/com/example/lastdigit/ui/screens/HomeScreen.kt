package com.example.lastdigit.ui.screens

import android.content.Intent
import android.widget.Toast
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.GridOn
import androidx.compose.material.icons.filled.MonetizationOn
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.lastdigit.ui.components.InfoCard
import com.example.lastdigit.ui.theme.IconCyan
import com.example.lastdigit.ui.theme.IconIndigo
import com.example.lastdigit.ui.theme.IconOrange
import com.example.lastdigit.ui.theme.IconPink
import com.example.lastdigit.ui.theme.IconPurple
import com.example.lastdigit.ui.theme.IconTeal
import com.example.lastdigit.ui.theme.NavyDark
import com.example.lastdigit.ui.theme.NavyPrimary
import com.example.lastdigit.ui.theme.OrangePrimary

import androidx.compose.foundation.layout.width
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.PrivacyTip
import androidx.compose.material3.Icon

@Composable
fun HomeScreen(
    onNavigateToJodiFinder: () -> Unit,
    onNavigateToLastNumber: () -> Unit,
    onNavigateToLuckyNumberSearch: () -> Unit,
    onNavigateToNumberPattern: () -> Unit,
    onNavigateToNumberCombination: () -> Unit,
    onNavigateToAdmin: () -> Unit,
    onNavigateToPrivacyPolicy: () -> Unit,
    onNavigateToDisclaimer: () -> Unit
) {
    val context = LocalContext.current
    val scrollState = rememberScrollState()
    var tapCount by remember { mutableIntStateOf(0) }

    val handleSecretTap = {
        tapCount++
        if (tapCount >= 5) {
            tapCount = 0
            Toast.makeText(context, "Admin Mode Unlocked", Toast.LENGTH_SHORT).show()
            onNavigateToAdmin()
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(NavyPrimary, NavyDark)
                )
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
                .verticalScroll(scrollState)
                .padding(horizontal = 16.dp, vertical = 8.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Spacer(modifier = Modifier.height(28.dp))

            // Bullseye Target Logo Graphic (Secret tap trigger)
            Canvas(
                modifier = Modifier
                    .size(64.dp)
                    .clickable { handleSecretTap() }
                    .testTag("app_target_logo")
            ) {
                val center = Offset(size.width / 2f, size.height / 2f)
                val radius = size.width / 2f

                // Outer Orange Circle
                drawCircle(color = OrangePrimary, radius = radius, center = center)

                // Concentric White Rings
                drawCircle(color = Color.White, radius = radius * 0.7f, center = center, style = Stroke(width = 3f))
                drawCircle(color = Color.White, radius = radius * 0.5f, center = center, style = Stroke(width = 3f))

                // Crosshairs
                drawLine(
                    color = Color.White,
                    start = Offset(center.x, center.y - radius * 0.9f),
                    end = Offset(center.x, center.y + radius * 0.9f),
                    strokeWidth = 3f
                )
                drawLine(
                    color = Color.White,
                    start = Offset(center.x - radius * 0.9f, center.y),
                    end = Offset(center.x + radius * 0.9f, center.y),
                    strokeWidth = 3f
                )

                // Center White Dot
                drawCircle(color = Color.White, radius = radius * 0.16f, center = center)
            }

            Spacer(modifier = Modifier.height(12.dp))

            Text(
                text = "LAST DIGIT",
                color = Color.White,
                fontSize = 32.sp,
                fontWeight = FontWeight.Bold,
                letterSpacing = 2.sp,
                modifier = Modifier
                    .clickable { handleSecretTap() }
                    .testTag("app_title_text")
            )

            Spacer(modifier = Modifier.height(6.dp))

            Box(
                modifier = Modifier
                    .background(Color.White, RoundedCornerShape(6.dp))
                    .padding(horizontal = 14.dp, vertical = 6.dp)
            ) {
                Text(
                    text = "Lottery Last Digit Today",
                    color = Color.Black,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold
                )
            }

            Spacer(modifier = Modifier.height(24.dp))

            // 2-Column Grid Row 1
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                InfoCard(
                    icon = Icons.Default.Search,
                    title = "First Prize Last Jodi\nNumber",
                    iconBgColor = IconPink,
                    onClick = onNavigateToJodiFinder,
                    modifier = Modifier.weight(1f),
                    testTag = "jodi_finder_card"
                )
                InfoCard(
                    icon = Icons.Default.Search,
                    title = "First Prize Last\nNumber",
                    iconBgColor = IconCyan,
                    onClick = onNavigateToLastNumber,
                    modifier = Modifier.weight(1f),
                    testTag = "last_number_card"
                )
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Single Row: Lucky Number Search
            InfoCard(
                icon = Icons.Default.MonetizationOn,
                title = "Lucky Number Search",
                iconBgColor = IconOrange,
                onClick = onNavigateToLuckyNumberSearch,
                testTag = "lucky_number_search_card"
            )

            Spacer(modifier = Modifier.height(12.dp))

            // 2-Column Grid Row 2
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                InfoCard(
                    icon = Icons.Default.BarChart,
                    title = "Number Pattern",
                    iconBgColor = IconTeal,
                    onClick = onNavigateToNumberPattern,
                    modifier = Modifier.weight(1f),
                    testTag = "number_pattern_card"
                )
                InfoCard(
                    icon = Icons.Default.GridOn,
                    title = "Number Combination",
                    iconBgColor = IconPurple,
                    onClick = onNavigateToNumberCombination,
                    modifier = Modifier.weight(1f),
                    testTag = "number_combination_card"
                )
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Share Card
            InfoCard(
                icon = Icons.Default.Share,
                title = "Share This App",
                iconBgColor = IconIndigo,
                isRowLayout = true,
                onClick = {
                    val shareIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        putExtra(
                            Intent.EXTRA_TEXT,
                            "Check out the LAST DIGIT app for lottery results! https://play.google.com/store/apps/details?id=jp.lastdigit.com"
                        )
                    }
                    context.startActivity(Intent.createChooser(shareIntent, "Share LAST DIGIT"))
                },
                testTag = "share_card"
            )

            Spacer(modifier = Modifier.height(16.dp))

            // Privacy Policy & Disclaimer Footer Links
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    modifier = Modifier
                        .clickable { onNavigateToPrivacyPolicy() }
                        .padding(8.dp)
                        .testTag("privacy_link"),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Default.PrivacyTip,
                        contentDescription = "Privacy Policy",
                        tint = Color.White.copy(alpha = 0.9f),
                        modifier = Modifier.size(18.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "Privacy Policy",
                        color = Color.White.copy(alpha = 0.9f),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Medium
                    )
                }

                Row(
                    modifier = Modifier
                        .clickable { onNavigateToDisclaimer() }
                        .padding(8.dp)
                        .testTag("disclaimer_link"),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Default.Info,
                        contentDescription = "Disclaimer",
                        tint = Color.White.copy(alpha = 0.9f),
                        modifier = Modifier.size(18.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "Disclaimer",
                        color = Color.White.copy(alpha = 0.9f),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Medium
                    )
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            Text(
                text = "Version 4.7",
                color = Color.White.copy(alpha = 0.6f),
                fontSize = 12.sp,
                fontWeight = FontWeight.Normal,
                modifier = Modifier.align(Alignment.CenterHorizontally)
            )

            Spacer(modifier = Modifier.height(20.dp))
        }
    }
}

