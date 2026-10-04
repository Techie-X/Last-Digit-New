package com.example.lastdigit.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.lastdigit.data.AppDatabase
import com.example.lastdigit.data.AppUpdateConfig
import com.example.lastdigit.data.JodiEntity
import com.example.lastdigit.data.JodiRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.math.sin

class MainViewModel(application: Application) : AndroidViewModel(application) {
    private val repository: JodiRepository

    val allRecords: StateFlow<List<JodiEntity>>

    // Admin Authentication State
    private val _isAdminLoggedIn = MutableStateFlow(false)
    val isAdminLoggedIn: StateFlow<Boolean> = _isAdminLoggedIn.asStateFlow()

    init {
        val db = AppDatabase.getDatabase(application)
        repository = JodiRepository(db.jodiDao())
        
        repository.startFirestoreSync(viewModelScope)
        repository.startUpdateConfigSync()

        allRecords = repository.allRecords
            .map { list ->
                list.sortedByDescending { rec ->
                    repository.parseDateToTimestamp(rec.date) ?: rec.createdAt
                }
            }
            .map { list -> filterLastTwoMonths(list) }
            .stateIn(
                scope = viewModelScope,
                started = SharingStarted.WhileSubscribed(5000),
                initialValue = emptyList()
            )
    }

    private fun filterLastTwoMonths(records: List<JodiEntity>): List<JodiEntity> {
        if (records.isEmpty()) return emptyList()

        val cal = Calendar.getInstance().apply {
            set(Calendar.DAY_OF_MONTH, 1)
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
            add(Calendar.MONTH, -2)
        }
        val twoMonthsCutoff = cal.timeInMillis

        val filtered = records.filter { rec ->
            val dateMs = repository.parseDateToTimestamp(rec.date) ?: rec.createdAt
            dateMs >= twoMonthsCutoff
        }
        return if (filtered.isNotEmpty()) filtered else records.take(60)
    }

    fun loginAdmin(email: String, pass: String): Boolean {
        // Admin credentials check
        if (email.trim().equals("jap.lastdigit@gmail.com", ignoreCase = true) && pass == "Assam9577@") {
            _isAdminLoggedIn.value = true
            return true
        }
        return false
    }

    fun logoutAdmin() {
        _isAdminLoggedIn.value = false
    }

    suspend fun saveAdminData(
        date: String,
        jodi11AM: String, last11AM: String,
        jodi12PM: String, last12PM: String,
        jodi04PM: String, last04PM: String,
        jodi07PM: String, last07PM: String,
        jodi09PM: String, last09PM: String
    ) {
        val existing = repository.getRecordByDate(date)
        val record = JodiEntity(
            date = date,
            jodi11AM = jodi11AM.take(2),
            last11AM = last11AM.take(1),
            jodi12PM = jodi12PM.take(2),
            last12PM = last12PM.take(1),
            jodi04PM = jodi04PM.take(2),
            last04PM = last04PM.take(1),
            jodi07PM = jodi07PM.take(2),
            last07PM = last07PM.take(1),
            jodi09PM = jodi09PM.take(2),
            last09PM = last09PM.take(1),
            createdAt = existing?.createdAt ?: (repository.parseDateToTimestamp(date) ?: System.currentTimeMillis())
        )
        repository.saveRecord(record)
    }

    suspend fun getRecordForDate(date: String): JodiEntity? {
        return repository.getRecordByDate(date)
    }

    suspend fun deleteAdminData(date: String) {
        repository.deleteRecordByDate(date)
    }

    suspend fun cleanAllDummyData() {
        repository.cleanAllSampleDummyRecords()
    }

    suspend fun purgeAllData() {
        repository.purgeAllRecords()
    }

    val appUpdateConfig: StateFlow<AppUpdateConfig?> = repository.appUpdateConfig

    suspend fun saveAppUpdateConfig(config: AppUpdateConfig) {
        repository.saveUpdateConfig(config)
    }

    // Number Permutation Generator
    fun generatePermutations(input: String): List<String> {
        if (input.isBlank() || input.length > 4) return emptyList()
        val chars = input.toCharArray()
        val result = mutableSetOf<String>()

        fun permute(current: String, remaining: List<Char>) {
            if (current.length == chars.size) {
                result.add(current)
                return
            }
            for (i in remaining.indices) {
                val nextChar = remaining[i]
                val nextRemaining = remaining.subList(0, i) + remaining.subList(i + 1, remaining.size)
                permute(current + nextChar, nextRemaining)
            }
        }

        permute("", chars.toList())
        return result.sorted()
    }

    // Daily Seeded Lucky Numbers
    fun getDailyLuckyNumbers(): List<Int> {
        val date = Calendar.getInstance()
        val seed = date.get(Calendar.YEAR) * 10000 + (date.get(Calendar.MONTH) + 1) * 100 + date.get(Calendar.DAY_OF_MONTH)
        val numbers = mutableSetOf<Int>()

        var currentSeed = seed.toDouble()
        var attempts = 0
        while (numbers.size < 4 && attempts < 100) {
            val x = sin(currentSeed) * 10000
            val randomVal = x - kotlin.math.floor(x)
            val num = (randomVal * 10).toInt().coerceIn(0, 9)
            numbers.add(num)
            currentSeed += 1.0
            attempts++
        }
        return numbers.toList()
    }
}
