package com.example.lastdigit.ui.screens

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.SystemUpdate
import androidx.compose.material3.AssistChip
import androidx.compose.material3.AssistChipDefaults
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.example.lastdigit.data.AppUpdateConfig
import com.example.lastdigit.ui.components.TopHeader
import com.example.lastdigit.ui.theme.OrangePrimary
import com.example.lastdigit.BuildConfig
import com.example.lastdigit.ui.theme.TextDark
import com.example.lastdigit.viewmodel.MainViewModel
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

@Composable
fun AdminPanelScreen(
    viewModel: MainViewModel,
    onLogout: () -> Unit,
    onBackClick: () -> Unit
) {
    val scope = rememberCoroutineScope()
    val scrollState = rememberScrollState()

    val todayFormatted = remember { SimpleDateFormat("dd-MM-yy", Locale.US).format(Date()) }
    val yesterdayFormatted = remember {
        val cal = Calendar.getInstance()
        cal.add(Calendar.DAY_OF_YEAR, -1)
        SimpleDateFormat("dd-MM-yy", Locale.US).format(cal.time)
    }
    var selectedDate by remember { mutableStateOf(todayFormatted) }

    BackHandler {
        onBackClick()
    }

    var jodi11AM by remember { mutableStateOf("") }
    var last11AM by remember { mutableStateOf("") }

    var jodi12PM by remember { mutableStateOf("") }
    var last12PM by remember { mutableStateOf("") }

    var jodi04PM by remember { mutableStateOf("") }
    var last04PM by remember { mutableStateOf("") }

    var jodi07PM by remember { mutableStateOf("") }
    var last07PM by remember { mutableStateOf("") }

    var jodi09PM by remember { mutableStateOf("") }
    var last09PM by remember { mutableStateOf("") }

    var statusMessage by remember { mutableStateOf<String?>(null) }

    val currentUpdateConfig by viewModel.appUpdateConfig.collectAsStateWithLifecycle()

    var minVersionCodeText by remember { mutableStateOf("47") }
    var latestVersionNameText by remember { mutableStateOf("4.7") }
    var updateMessageText by remember { mutableStateOf("A new version of LAST DIGIT is available on Google Play. Please update now to continue enjoying fast and accurate results.") }
    var isMandatoryUpdate by remember { mutableStateOf(false) }

    LaunchedEffect(currentUpdateConfig) {
        currentUpdateConfig?.let {
            minVersionCodeText = it.minVersionCode.toString()
            latestVersionNameText = it.latestVersionName
            updateMessageText = it.updateMessage
            isMandatoryUpdate = it.isMandatory
        }
    }

    LaunchedEffect(selectedDate) {
        val record = viewModel.getRecordForDate(selectedDate)
        if (record != null) {
            jodi11AM = record.jodi11AM
            last11AM = record.last11AM

            jodi12PM = record.jodi12PM
            last12PM = record.last12PM

            jodi04PM = record.jodi04PM
            last04PM = record.last04PM

            jodi07PM = record.jodi07PM
            last07PM = record.last07PM

            jodi09PM = record.jodi09PM
            last09PM = record.last09PM
        } else {
            jodi11AM = ""
            last11AM = ""
            jodi12PM = ""
            last12PM = ""
            jodi04PM = ""
            last04PM = ""
            jodi07PM = ""
            last07PM = ""
            jodi09PM = ""
            last09PM = ""
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .navigationBarsPadding()
            .background(Color(0xFFF3F4F6))
    ) {
        TopHeader(
            title = "Admin Panel",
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
                        .padding(16.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Manage Daily Numbers",
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold,
                            color = TextDark
                        )
                        OutlinedButton(
                            onClick = {
                                viewModel.logoutAdmin()
                                onLogout()
                            },
                            shape = RoundedCornerShape(4.dp)
                        ) {
                            Text("Logout", fontSize = 12.sp, color = Color.Red)
                        }
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Text(text = "Date (dd-MM-yy):", fontSize = 13.sp, fontWeight = FontWeight.Medium, color = TextDark)
                    Spacer(modifier = Modifier.height(4.dp))
                    OutlinedTextField(
                        value = selectedDate,
                        onValueChange = { selectedDate = it },
                        singleLine = true,
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("admin_date_input"),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedTextColor = TextDark,
                            unfocusedTextColor = TextDark,
                            focusedContainerColor = Color.White,
                            unfocusedContainerColor = Color.White
                        )
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        AssistChip(
                            onClick = { selectedDate = todayFormatted },
                            label = { Text("Today ($todayFormatted)", fontSize = 12.sp) }
                        )
                        AssistChip(
                            onClick = { selectedDate = yesterdayFormatted },
                            label = { Text("Yesterday ($yesterdayFormatted)", fontSize = 12.sp) }
                        )
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    val slots = listOf(
                        Triple("11 AM", jodi11AM to { s: String -> jodi11AM = s.filter { it.isDigit() }.take(2) }, last11AM to { s: String -> last11AM = s.filter { it.isDigit() }.take(1) }),
                        Triple("12 PM", jodi12PM to { s: String -> jodi12PM = s.filter { it.isDigit() }.take(2) }, last12PM to { s: String -> last12PM = s.filter { it.isDigit() }.take(1) }),
                        Triple("04 PM", jodi04PM to { s: String -> jodi04PM = s.filter { it.isDigit() }.take(2) }, last04PM to { s: String -> last04PM = s.filter { it.isDigit() }.take(1) }),
                        Triple("07 PM", jodi07PM to { s: String -> jodi07PM = s.filter { it.isDigit() }.take(2) }, last07PM to { s: String -> last07PM = s.filter { it.isDigit() }.take(1) }),
                        Triple("09 PM", jodi09PM to { s: String -> jodi09PM = s.filter { it.isDigit() }.take(2) }, last09PM to { s: String -> last09PM = s.filter { it.isDigit() }.take(1) })
                    )

                    slots.forEach { (time, jodiState, lastState) ->
                        Card(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 8.dp),
                            shape = RoundedCornerShape(6.dp),
                            colors = CardDefaults.cardColors(containerColor = Color(0xFFFAFAFA)),
                            elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text(
                                    text = time,
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = TextDark
                                )
                                Spacer(modifier = Modifier.height(8.dp))

                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(text = "Jodi (2 digits)", fontSize = 11.sp, color = Color.Gray)
                                        OutlinedTextField(
                                            value = jodiState.first,
                                            onValueChange = jodiState.second,
                                            singleLine = true,
                                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                                            modifier = Modifier.fillMaxWidth(),
                                            colors = OutlinedTextFieldDefaults.colors(
                                                focusedTextColor = TextDark,
                                                unfocusedTextColor = TextDark,
                                                focusedContainerColor = Color.White,
                                                unfocusedContainerColor = Color.White
                                            )
                                        )
                                    }

                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(text = "Last (1 digit)", fontSize = 11.sp, color = Color.Gray)
                                        OutlinedTextField(
                                            value = lastState.first,
                                            onValueChange = lastState.second,
                                            singleLine = true,
                                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                                            modifier = Modifier.fillMaxWidth(),
                                            colors = OutlinedTextFieldDefaults.colors(
                                                focusedTextColor = TextDark,
                                                unfocusedTextColor = TextDark,
                                                focusedContainerColor = Color.White,
                                                unfocusedContainerColor = Color.White
                                            )
                                        )
                                    }
                                }
                            }
                        }
                    }

                    if (statusMessage != null) {
                        Spacer(modifier = Modifier.height(12.dp))
                        Text(
                            text = statusMessage!!,
                            color = Color(0xFF15803D),
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Medium
                        )
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Button(
                        onClick = {
                            scope.launch {
                                viewModel.saveAdminData(
                                    date = selectedDate,
                                    jodi11AM = jodi11AM, last11AM = last11AM,
                                    jodi12PM = jodi12PM, last12PM = last12PM,
                                    jodi04PM = jodi04PM, last04PM = last04PM,
                                    jodi07PM = jodi07PM, last07PM = last07PM,
                                    jodi09PM = jodi09PM, last09PM = last09PM
                                )
                                statusMessage = "Data for $selectedDate saved successfully!"
                            }
                        },
                        shape = RoundedCornerShape(6.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = OrangePrimary),
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("admin_save_button")
                    ) {
                        Text(
                            text = "Save Data",
                            color = Color.White,
                            fontWeight = FontWeight.Bold,
                            fontSize = 15.sp
                        )
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    OutlinedButton(
                        onClick = {
                            scope.launch {
                                viewModel.deleteAdminData(selectedDate)
                                jodi11AM = ""
                                last11AM = ""
                                jodi12PM = ""
                                last12PM = ""
                                jodi04PM = ""
                                last04PM = ""
                                jodi07PM = ""
                                last07PM = ""
                                jodi09PM = ""
                                last09PM = ""
                                statusMessage = "Data for $selectedDate cleared/deleted!"
                            }
                        },
                        shape = RoundedCornerShape(6.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("admin_delete_button")
                    ) {
                        Text(
                            text = "Clear / Delete Date Record",
                            color = Color(0xFFDC2626),
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.sp
                        )
                    }

                    Spacer(modifier = Modifier.height(12.dp))

                    Button(
                        onClick = {
                            scope.launch {
                                viewModel.cleanAllDummyData()
                                val rec = viewModel.getRecordForDate(selectedDate)
                                if (rec != null) {
                                    jodi11AM = rec.jodi11AM
                                    last11AM = rec.last11AM
                                    jodi12PM = rec.jodi12PM
                                    last12PM = rec.last12PM
                                    jodi04PM = rec.jodi04PM
                                    last04PM = rec.last04PM
                                    jodi07PM = rec.jodi07PM
                                    last07PM = rec.last07PM
                                    jodi09PM = rec.jodi09PM
                                    last09PM = rec.last09PM
                                } else {
                                    jodi11AM = ""
                                    last11AM = ""
                                    jodi12PM = ""
                                    last12PM = ""
                                    jodi04PM = ""
                                    last04PM = ""
                                    jodi07PM = ""
                                    last07PM = ""
                                    jodi09PM = ""
                                    last09PM = ""
                                }
                                statusMessage = "All auto-filled dummy sample data has been completely wiped!"
                            }
                        },
                        shape = RoundedCornerShape(6.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF4B5563)),
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("admin_clean_dummy_button")
                    ) {
                        Text(
                            text = "Purge All Auto-Filled Dummy Data",
                            color = Color.White,
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 14.sp
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(16.dp))

            // Play Store & In-App Update Control Card
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 20.dp),
                shape = RoundedCornerShape(8.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.Default.SystemUpdate,
                            contentDescription = "Update Control",
                            tint = OrangePrimary,
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "Play Store & In-App Update Alert",
                            fontSize = 16.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFF1E3A8A)
                        )
                    }

                    Spacer(modifier = Modifier.height(4.dp))

                    Text(
                        text = "Broadcast mandatory or optional update alerts to existing users when you publish a new version on Google Play.",
                        fontSize = 12.sp,
                        color = Color(0xFF6B7280)
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = "Current App Build: Version ${BuildConfig.VERSION_NAME} (Code ${BuildConfig.VERSION_CODE})",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = Color(0xFF374151)
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    OutlinedTextField(
                        value = minVersionCodeText,
                        onValueChange = { minVersionCodeText = it.filter { ch -> ch.isDigit() } },
                        label = { Text("Minimum Version Code (e.g. 47)") },
                        modifier = Modifier.fillMaxWidth(),
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    OutlinedTextField(
                        value = latestVersionNameText,
                        onValueChange = { latestVersionNameText = it },
                        label = { Text("Latest Version Name (e.g. 4.7)") },
                        modifier = Modifier.fillMaxWidth(),
                        singleLine = true
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    OutlinedTextField(
                        value = updateMessageText,
                        onValueChange = { updateMessageText = it },
                        label = { Text("Update Notification Message") },
                        modifier = Modifier.fillMaxWidth(),
                        maxLines = 3
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "Force Mandatory Update",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = Color(0xFF111827)
                            )
                            Text(
                                text = "Blocks app usage until user updates from Play Store",
                                fontSize = 12.sp,
                                color = Color(0xFF6B7280)
                            )
                        }
                        Switch(
                            checked = isMandatoryUpdate,
                            onCheckedChange = { isMandatoryUpdate = it },
                            colors = SwitchDefaults.colors(
                                checkedThumbColor = OrangePrimary,
                                checkedTrackColor = OrangePrimary.copy(alpha = 0.5f)
                            )
                        )
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Button(
                        onClick = {
                            scope.launch {
                                val minCode = minVersionCodeText.toLongOrNull() ?: 1L
                                val config = AppUpdateConfig(
                                    minVersionCode = minCode,
                                    latestVersionCode = minCode,
                                    latestVersionName = latestVersionNameText.ifBlank { "4.7" },
                                    updateTitle = if (isMandatoryUpdate) "Mandatory Update Required" else "Update Available",
                                    updateMessage = updateMessageText.ifBlank { "A new version of LAST DIGIT is available on Google Play. Please update now to continue." },
                                    isMandatory = isMandatoryUpdate,
                                    playStoreUrl = "https://play.google.com/store/apps/details?id=jp.lastdigit.com"
                                )
                                viewModel.saveAppUpdateConfig(config)
                                statusMessage = "Update alert broadcasted! Users below version $minCode will be prompted to update."
                            }
                        },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(8.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = OrangePrimary)
                    ) {
                        Text(
                            text = "Broadcast Update Alert to All Users",
                            color = Color.White,
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.sp
                        )
                    }
                }
            }
        }
    }
}
