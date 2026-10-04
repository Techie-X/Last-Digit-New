package com.example.lastdigit.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.example.lastdigit.ui.components.TopHeader
import com.example.lastdigit.ui.theme.RedAccent
import com.example.lastdigit.ui.theme.TextDark
import com.example.lastdigit.ui.theme.YellowHighlight
import com.example.lastdigit.viewmodel.MainViewModel

@Composable
fun LastNumberScreen(
    viewModel: MainViewModel,
    onBackClick: () -> Unit
) {
    val records by viewModel.allRecords.collectAsStateWithLifecycle()
    var searchQuery by remember { mutableStateOf("") }

    val timeSlots = listOf("11 AM", "12 PM", "04 PM", "07 PM", "09 PM")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .navigationBarsPadding()
            .background(Color.White)
    ) {
        TopHeader(
            title = "First Prize Last Number",
            onBackClick = onBackClick
        )

        // Search Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "SEARCH",
                fontWeight = FontWeight.Bold,
                color = Color.Black,
                fontSize = 14.sp
            )
            Spacer(modifier = Modifier.width(12.dp))
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { input ->
                    val filtered = input.filter { it.isDigit() }.take(1)
                    searchQuery = filtered
                },
                placeholder = { Text("Search Number", color = Color.Gray, fontSize = 13.sp) },
                singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(
                                imageVector = Icons.Default.Clear,
                                contentDescription = "Clear search",
                                tint = Color.Gray
                            )
                        }
                    }
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("last_number_search_input"),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = RedAccent,
                    unfocusedBorderColor = Color.Gray,
                    focusedTextColor = TextDark,
                    unfocusedTextColor = TextDark,
                    focusedContainerColor = Color.White,
                    unfocusedContainerColor = Color.White
                )
            )
        }

        // Table Header
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(RedAccent)
                .border(1.dp, Color.Black)
        ) {
            Box(
                modifier = Modifier
                    .weight(1.3f)
                    .height(48.dp)
                    .border(0.5.dp, Color.Black),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "DATE",
                    color = Color.White,
                    fontWeight = FontWeight.Bold,
                    fontSize = 18.sp
                )
            }
            timeSlots.forEach { slot ->
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .border(0.5.dp, Color.Black),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = slot,
                        color = Color.White,
                        fontWeight = FontWeight.Bold,
                        fontSize = 18.sp,
                        textAlign = TextAlign.Center
                    )
                }
            }
        }

        val hasMatches = searchQuery.isNotEmpty() && records.any { rec ->
            listOf(rec.last11AM, rec.last12PM, rec.last04PM, rec.last07PM, rec.last09PM).any { last ->
                last.contains(searchQuery)
            }
        }

        if (records.isEmpty()) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(32.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(text = "Loading data...", color = Color.Gray)
            }
        } else {
            LazyColumn(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
            ) {
                items(records, key = { it.date }) { record ->
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .border(0.5.dp, Color.Black)
                    ) {
                        Box(
                            modifier = Modifier
                                .weight(1.3f)
                                .height(48.dp)
                                .border(0.5.dp, Color.Black),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = record.date,
                                fontWeight = FontWeight.Bold,
                                color = TextDark,
                                fontSize = 17.sp
                            )
                        }

                        val slotValues = listOf(
                            record.last11AM,
                            record.last12PM,
                            record.last04PM,
                            record.last07PM,
                            record.last09PM
                        )

                        slotValues.forEach { lastVal ->
                            val isHighlighted = searchQuery.isNotEmpty() && lastVal.contains(searchQuery)

                            Box(
                                modifier = Modifier
                                    .weight(1f)
                                    .height(48.dp)
                                    .border(0.5.dp, Color.Black),
                                contentAlignment = Alignment.Center
                            ) {
                                if (isHighlighted) {
                                    Box(
                                        modifier = Modifier
                                            .background(YellowHighlight, RoundedCornerShape(4.dp))
                                            .padding(horizontal = 6.dp, vertical = 2.dp)
                                    ) {
                                        Text(
                                            text = lastVal.ifEmpty { "-" },
                                            fontWeight = FontWeight.Bold,
                                            color = Color.Black,
                                            fontSize = 17.sp
                                        )
                                    }
                                } else {
                                    Text(
                                        text = lastVal.ifEmpty { "-" },
                                        fontWeight = FontWeight.Medium,
                                        color = TextDark,
                                        fontSize = 17.sp
                                    )
                                }
                            }
                        }
                    }
                }
            }

            if (searchQuery.isNotEmpty() && !hasMatches) {
                Spacer(modifier = Modifier.height(16.dp))
                Text(
                    text = "No results found for \"$searchQuery\"",
                    color = Color.Gray,
                    fontSize = 14.sp,
                    textAlign = TextAlign.Center,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp)
                )
            }
        }
    }
}
