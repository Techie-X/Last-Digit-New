package com.example.lastdigit.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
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
import com.example.lastdigit.ui.components.TopHeader
import com.example.lastdigit.ui.theme.GridGreen
import com.example.lastdigit.ui.theme.GridYellow
import com.example.lastdigit.ui.theme.OrangePrimary
import com.example.lastdigit.ui.theme.RedAccent
import com.example.lastdigit.ui.theme.TextDark
import kotlin.random.Random

private const val GRID_SIZE = 9

@Composable
fun LuckyNumberSearchScreen(
    onBackClick: () -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var gridNumbers by remember { mutableStateOf<List<String>>(emptyList()) }

    LaunchedEffect(searchQuery) {
        val digits = if (searchQuery.isNotEmpty()) searchQuery.length else 2
        val list = mutableListOf<String>()
        val center = GRID_SIZE / 2
        val centerIndex = center * GRID_SIZE + center

        for (i in 0 until (GRID_SIZE * GRID_SIZE)) {
            if (searchQuery.isNotEmpty() && i == centerIndex) {
                list.add(searchQuery)
            } else {
                list.add(generateRandomNumberStr(digits))
            }
        }
        gridNumbers = list
    }

    val displayDigits = if (searchQuery.isNotEmpty()) searchQuery.length else 2
    val fontSize = when (displayDigits) {
        5 -> 9.sp
        4 -> 11.sp
        3 -> 13.sp
        2 -> 15.sp
        else -> 17.sp
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .navigationBarsPadding()
            .background(Color.White)
    ) {
        TopHeader(
            title = "Lucky Number Search",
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
                    val filtered = input.filter { it.isDigit() }.take(5)
                    searchQuery = filtered
                },
                placeholder = { Text("Enter 1-5 digits", color = Color.Gray, fontSize = 13.sp) },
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
                    .testTag("lucky_number_search_input"),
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

        if (searchQuery.isEmpty()) {
            Text(
                text = "Showing 9×9 Lucky Pattern. Type 1 to 5 digits above to place your number in the matrix center.",
                color = Color.Gray,
                fontSize = 12.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 4.dp)
            )
        } else {
            Text(
                text = "Lucky matrix centered on \"$searchQuery\"",
                color = OrangePrimary,
                fontWeight = FontWeight.SemiBold,
                fontSize = 13.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 4.dp)
            )
        }

        Spacer(modifier = Modifier.height(8.dp))

        if (gridNumbers.isNotEmpty()) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(12.dp),
                contentAlignment = Alignment.Center
            ) {
                LazyVerticalGrid(
                    columns = GridCells.Fixed(GRID_SIZE),
                    modifier = Modifier
                        .fillMaxWidth()
                        .aspectRatio(1f)
                ) {
                    items(GRID_SIZE * GRID_SIZE) { index ->
                        val row = index / GRID_SIZE
                        val col = index % GRID_SIZE
                        val center = GRID_SIZE / 2
                        val isCenter = row == center && col == center

                        val bgColor = when {
                            isCenter && searchQuery.isNotEmpty() -> OrangePrimary
                            row == center || col == center -> GridYellow
                            row == col || row + col == GRID_SIZE - 1 -> GridGreen
                            else -> Color.White
                        }

                        val textColor = if (isCenter && searchQuery.isNotEmpty()) Color.White else Color.Black

                        Box(
                            modifier = Modifier
                                .aspectRatio(1f)
                                .padding(1.dp)
                                .background(bgColor, RoundedCornerShape(3.dp))
                                .border(
                                    if (isCenter && searchQuery.isNotEmpty()) 1.5.dp else 0.5.dp,
                                    if (isCenter && searchQuery.isNotEmpty()) Color.DarkGray else Color.LightGray,
                                    RoundedCornerShape(3.dp)
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = gridNumbers.getOrElse(index) { "" },
                                color = textColor,
                                fontWeight = FontWeight.Bold,
                                fontSize = fontSize
                            )
                        }
                    }
                }
            }
        }
    }
}

private fun generateRandomNumberStr(digits: Int): String {
    if (digits <= 0) return "0"
    if (digits == 1) return Random.nextInt(0, 10).toString()
    val min = Math.pow(10.0, (digits - 1).toDouble()).toInt()
    val max = Math.pow(10.0, digits.toDouble()).toInt() - 1
    return Random.nextInt(min, max + 1).toString()
}
