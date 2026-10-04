package com.example.lastdigit.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.lastdigit.ui.components.TopHeader
import com.example.lastdigit.ui.theme.TextDark

@Composable
fun DisclaimerScreen(
    onBackClick: () -> Unit
) {
    val scrollState = rememberScrollState()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .navigationBarsPadding()
            .background(Color(0xFFF3F4F6))
    ) {
        TopHeader(
            title = "Disclaimer",
            onBackClick = onBackClick
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .padding(16.dp)
        ) {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(8.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(20.dp)
                ) {
                    Text(
                        text = "Disclaimer for LAST DIGIT",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = TextDark
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = "Effective Date: 04/08/2025",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium,
                        color = Color.Gray
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = "Please read this disclaimer carefully before using the LAST DIGIT application.",
                        fontSize = 13.sp,
                        color = Color(0xFF374151),
                        lineHeight = 18.sp
                    )

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("1. Not an Official Lottery App")
                    SectionBody("LAST DIGIT is an independent application designed strictly for informational, educational, and analytical purposes. This app is NOT an official lottery application and is NOT affiliated with, authorized, maintained, sponsored, or endorsed by any government entity, state lottery board, or official organization.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("2. No Gambling or Real Money Betting")
                    SectionBody("This application does not offer, sell, promote, or facilitate real-money gambling, lottery ticket sales, or betting activities of any kind. No financial transactions take place within this app.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("3. Informational & Entertainment Use Only")
                    SectionBody("All numbers, Jodi combinations, lucky number generators, and pattern grids provided in this application are strictly for analytical reference and general interest. We make no representations or guarantees regarding accuracy, reliability, or completeness of any results shown.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("4. Verification Responsibility")
                    SectionBody("Users are strongly advised to verify all result data with official government publications, state lottery gazettes, or authorized local centers before relying on any information provided within the app.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("5. Limitation of Liability")
                    SectionBody("Under no circumstances shall the developers or publishers of LAST DIGIT be held liable for any direct or indirect loss or damages arising from the use or reliance upon information contained within this app.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("6. Contact Information")
                    SectionBody("If you have any questions or require further clarification regarding this Disclaimer, please contact us at: help.lastdigit@gmail.com")

                    Spacer(modifier = Modifier.height(16.dp))
                }
            }
        }
    }
}

@Composable
private fun SectionHeader(title: String) {
    Text(
        text = title,
        fontSize = 14.sp,
        fontWeight = FontWeight.Bold,
        color = TextDark
    )
}

@Composable
private fun SectionBody(body: String) {
    Spacer(modifier = Modifier.height(4.dp))
    Text(
        text = body,
        fontSize = 13.sp,
        color = Color(0xFF4B5563),
        lineHeight = 18.sp
    )
}
