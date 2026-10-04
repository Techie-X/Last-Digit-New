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
fun PrivacyPolicyScreen(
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
            title = "Privacy Policy",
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
                        text = "Privacy Policy for LAST DIGIT",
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
                        text = "At LAST DIGIT, we are committed to respecting your privacy. This Privacy Policy explains how our app handles your information.",
                        fontSize = 13.sp,
                        color = Color(0xFF374151),
                        lineHeight = 18.sp
                    )

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("1. No Data Collection")
                    SectionBody("We do not collect, store, or share any personal information. The app is designed to run entirely on your device without transmitting any data to our servers or any third-party services.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("2. No Permissions Required")
                    SectionBody("The LAST DIGIT app does not request or access any dangerous permissions like Camera, Microphone, Gallery, Location, Contacts, or Files.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("3. No Account or Login")
                    SectionBody("You do not need to create an account or log in to use this app. We believe in providing a simple and private user experience.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("4. No Ads or Analytics")
                    SectionBody("We do not use any advertising or analytics tools. Your activity within the app is not tracked or analyzed in any way.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("5. Children's Privacy")
                    SectionBody("This app is suitable for all users. Since we do not collect any information, we also fully comply with children's privacy laws such as COPPA and similar global standards.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("6. Changes to this Policy")
                    SectionBody("We may update this privacy policy in the future. If we do, we will post the updated policy here.")

                    Spacer(modifier = Modifier.height(16.dp))

                    SectionHeader("7. Contact Us")
                    SectionBody("If you have any questions or concerns about this Privacy Policy, you can contact us at: help.lastdigit@gmail.com")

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
