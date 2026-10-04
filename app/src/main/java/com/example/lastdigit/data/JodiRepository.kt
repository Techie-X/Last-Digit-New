package com.example.lastdigit.data

import android.util.Log
import com.google.firebase.Timestamp
import com.google.firebase.firestore.DocumentChange
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.ListenerRegistration
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

class JodiRepository(private val dao: JodiDao) {
    val allRecords: Flow<List<JodiEntity>> = dao.getAllRecords()

    private val db: FirebaseFirestore by lazy {
        val instance = FirebaseFirestore.getInstance()
        try {
            val settings = com.google.firebase.firestore.FirebaseFirestoreSettings.Builder()
                .setLocalCacheSettings(com.google.firebase.firestore.PersistentCacheSettings.newBuilder().build())
                .build()
            instance.firestoreSettings = settings
        } catch (e: Exception) {
            Log.w("JodiRepository", "Firestore settings already initialized or failed to apply", e)
        }
        instance
    }
    private var snapshotListener: ListenerRegistration? = null
    private var configListener: ListenerRegistration? = null

    private val _appUpdateConfig = MutableStateFlow<AppUpdateConfig?>(null)
    val appUpdateConfig: StateFlow<AppUpdateConfig?> = _appUpdateConfig.asStateFlow()

    fun startUpdateConfigSync() {
        if (configListener != null) return
        try {
            configListener = db.collection("appConfig").document("updateConfig")
                .addSnapshotListener { snapshot, error ->
                    if (error != null) {
                        Log.e("JodiRepository", "Error fetching update config: ${error.message}")
                        return@addSnapshotListener
                    }
                    if (snapshot != null && snapshot.exists()) {
                        val minVersion = snapshot.getLong("minVersionCode") ?: 1L
                        val latestCode = snapshot.getLong("latestVersionCode") ?: 47L
                        val latestName = snapshot.getString("latestVersionName") ?: "4.7"
                        val title = snapshot.getString("updateTitle") ?: "Update Available"
                        val message = snapshot.getString("updateMessage") ?: "A new version of LAST DIGIT is available on Google Play. Please update now to continue enjoying fast and accurate results."
                        val mandatory = snapshot.getBoolean("isMandatory") ?: false
                        val url = snapshot.getString("playStoreUrl") ?: "https://play.google.com/store/apps/details?id=jp.lastdigit.com"
                        _appUpdateConfig.value = AppUpdateConfig(
                            minVersionCode = minVersion,
                            latestVersionCode = latestCode,
                            latestVersionName = latestName,
                            updateTitle = title,
                            updateMessage = message,
                            isMandatory = mandatory,
                            playStoreUrl = url
                        )
                    }
                }
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error setting up update config listener", e)
        }
    }

    suspend fun saveUpdateConfig(config: AppUpdateConfig) {
        try {
            val docRef = db.collection("appConfig").document("updateConfig")
            val data = mapOf(
                "minVersionCode" to config.minVersionCode,
                "latestVersionCode" to config.latestVersionCode,
                "latestVersionName" to config.latestVersionName,
                "updateTitle" to config.updateTitle,
                "updateMessage" to config.updateMessage,
                "isMandatory" to config.isMandatory,
                "playStoreUrl" to config.playStoreUrl,
                "updatedAt" to Timestamp.now()
            )
            docRef.set(data)
            _appUpdateConfig.value = config
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error saving update config to Firestore", e)
        }
    }

    suspend fun getRecordByDate(date: String): JodiEntity? = dao.getRecordByDate(date)

    suspend fun saveRecord(record: JodiEntity) {
        // Save locally first
        dao.insertOrUpdate(record)

        // Push to Firestore jodiData collection
        try {
            val docRef = db.collection("jodiData").document(record.date)
            val timesMap = mapOf(
                "11 AM" to mapOf("jodi" to record.jodi11AM, "lastNumber" to record.last11AM),
                "12 PM" to mapOf("jodi" to record.jodi12PM, "lastNumber" to record.last12PM),
                "04 PM" to mapOf("jodi" to record.jodi04PM, "lastNumber" to record.last04PM),
                "07 PM" to mapOf("jodi" to record.jodi07PM, "lastNumber" to record.last07PM),
                "09 PM" to mapOf("jodi" to record.jodi09PM, "lastNumber" to record.last09PM)
            )
            val dateMs = parseDateToTimestamp(record.date) ?: System.currentTimeMillis()
            val data = mapOf(
                "date" to record.date,
                "createdAt" to Timestamp(Date(dateMs)),
                "updatedAt" to Timestamp.now(),
                "times" to timesMap,
                // Flat keys for compatibility with external webhooks/dashboards
                "jodi11AM" to record.jodi11AM, "last11AM" to record.last11AM,
                "jodi12PM" to record.jodi12PM, "last12PM" to record.last12PM,
                "jodi04PM" to record.jodi04PM, "last04PM" to record.last04PM,
                "jodi07PM" to record.jodi07PM, "last07PM" to record.last07PM,
                "jodi09PM" to record.jodi09PM, "last09PM" to record.last09PM
            )
            docRef.set(data)
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error saving to Firestore", e)
        }
    }

    fun startFirestoreSync(scope: CoroutineScope) {
        if (snapshotListener != null) return
        try {
            // Firestore is the ONLY source of truth: only Admin data uploaded to Firestore will be kept
            snapshotListener = db.collection("jodiData")
                .addSnapshotListener { snapshot, error ->
                    if (error != null) {
                        Log.e("JodiRepository", "Firestore snapshot listener error: ${error.code} - ${error.message}")
                        return@addSnapshotListener
                    }

                    if (snapshot != null) {
                        scope.launch(Dispatchers.IO) {
                            val validFirestoreDates = mutableSetOf<String>()

                            // Insert/update records that exist in Firestore
                            for (doc in snapshot.documents) {
                                val entity = parseFirestoreDocument(doc.id, doc.data)
                                if (entity != null) {
                                    dao.insertOrUpdate(entity)
                                    validFirestoreDates.add(entity.date)
                                }
                            }

                            // Handle deletions from Firestore
                            for (change in snapshot.documentChanges) {
                                if (change.type == DocumentChange.Type.REMOVED) {
                                    dao.deleteByDate(change.document.id)
                                    validFirestoreDates.remove(change.document.id)
                                }
                            }

                            // Purge any local leftover/dummy dates that the Admin NEVER uploaded to Firestore
                            if (validFirestoreDates.isNotEmpty()) {
                                val localRecords = dao.getAllRecordsList()
                                for (local in localRecords) {
                                    if (local.date !in validFirestoreDates) {
                                        dao.deleteByDate(local.date)
                                    }
                                }
                            }
                        }
                    }
                }
        } catch (e: Exception) {
            Log.e("JodiRepository", "Failed to start Firestore sync", e)
        }
    }

    private fun parseFirestoreDocument(docId: String, data: Map<String, Any>?): JodiEntity? {
        if (data == null) return null

        val dateFromData = data["date"]?.toString()
        val rawDateStr = if (!dateFromData.isNullOrBlank()) dateFromData.trim() else docId.trim()

        val parsedDateMs = parseDateToTimestamp(rawDateStr) ?: parseDateToTimestamp(docId.trim())

        // If neither docId nor data["date"] is a valid date format, filter out this document
        if (parsedDateMs == null) {
            Log.w("JodiRepository", "Filtering out non-date document ID: $docId")
            return null
        }

        val timesMap = data["times"] as? Map<*, *> ?: emptyMap<Any, Any>()

        fun getSlotMap(vararg keys: String): Map<*, *>? {
            for (key in keys) {
                val map = timesMap[key] as? Map<*, *>
                if (map != null) return map
                val rootMap = data[key] as? Map<*, *>
                if (rootMap != null) return rootMap
            }
            return null
        }

        fun getJodi(vararg keys: String): String {
            val map = getSlotMap(*keys)
            if (map != null) {
                val valStr = (map["jodi"] ?: map["jodiNumber"])?.toString()
                if (!valStr.isNullOrEmpty()) return valStr
            }
            for (key in keys) {
                val keyNoSpace = key.replace(" ", "")
                val rootVal = (
                    data[key] ?:
                    data["jodi$keyNoSpace"] ?:
                    data["jodi_$keyNoSpace"] ?:
                    data["${keyNoSpace}_jodi"] ?:
                    data["jodi$key"] ?:
                    data["jodi_$key"] ?:
                    data["${key}_jodi"]
                )?.toString()
                if (!rootVal.isNullOrEmpty()) return rootVal
            }
            return ""
        }

        fun getLast(vararg keys: String): String {
            val map = getSlotMap(*keys)
            if (map != null) {
                val valStr = (map["lastNumber"] ?: map["last"] ?: map["lastDigit"] ?: map["last_number"])?.toString()
                if (!valStr.isNullOrEmpty()) return valStr
            }
            for (key in keys) {
                val keyNoSpace = key.replace(" ", "")
                val rootVal = (
                    data["last$keyNoSpace"] ?:
                    data["last_$keyNoSpace"] ?:
                    data["${keyNoSpace}_last"] ?:
                    data["last$key"] ?:
                    data["last_$key"] ?:
                    data["${key}_last"]
                )?.toString()
                if (!rootVal.isNullOrEmpty()) return rootVal
            }
            return ""
        }

        val createdAt = when (val c = data["createdAt"]) {
            is Timestamp -> c.toDate().time
            is Long -> c
            is Number -> c.toLong()
            else -> parsedDateMs
        }

        return JodiEntity(
            date = rawDateStr,
            jodi11AM = getJodi("11 AM", "11AM"),
            last11AM = getLast("11 AM", "11AM"),
            jodi12PM = getJodi("12 PM", "12PM"),
            last12PM = getLast("12 PM", "12PM"),
            jodi04PM = getJodi("04 PM", "4 PM", "04PM", "4PM"),
            last04PM = getLast("04 PM", "4 PM", "04PM", "4PM"),
            jodi07PM = getJodi("07 PM", "7 PM", "07PM", "7PM"),
            last07PM = getLast("07 PM", "7 PM", "07PM", "7PM"),
            jodi09PM = getJodi("09 PM", "9 PM", "09PM", "9PM"),
            last09PM = getLast("09 PM", "9 PM", "09PM", "9PM"),
            createdAt = createdAt
        )
    }

    fun parseDateToTimestamp(dateStr: String): Long? {
        val clean = dateStr.trim()
        val formats = listOf(
            "dd-MM-yyyy",
            "dd-MM-yy",
            "yyyy-MM-dd",
            "d-M-yyyy",
            "d-M-yy",
            "MM-dd-yyyy",
            "MM-dd-yy",
            "dd/MM/yyyy",
            "dd/MM/yy",
            "d/M/yyyy",
            "d/M/yy",
            "yyyy/MM/dd",
            "dd.MM.yyyy",
            "dd.MM.yy"
        )
        for (fmt in formats) {
            try {
                val sdf = SimpleDateFormat(fmt, Locale.US)
                sdf.isLenient = false
                val date = sdf.parse(clean)
                if (date != null) return date.time
            } catch (_: Exception) {}
        }
        return null
    }

    suspend fun deleteRecordByDate(date: String) {
        dao.deleteByDate(date)
        try {
            db.collection("jodiData").document(date).delete()
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error deleting from Firestore", e)
        }
    }

    suspend fun cleanAllSampleDummyRecords() {
        try {
            val sampleJodis = setOf("42", "89", "15", "73", "08", "91", "34", "62", "50", "27")
            val allRecords = dao.getAllRecordsList()
            for (rec in allRecords) {
                val matches = listOf(
                    rec.jodi11AM, rec.jodi12PM,
                    rec.jodi04PM, rec.jodi07PM, rec.jodi09PM
                ).count { it in sampleJodis }
                if (matches >= 4) { // Only delete if almost all slots match the exact old test mock
                    dao.deleteByDate(rec.date)
                    try {
                        db.collection("jodiData").document(rec.date).delete()
                    } catch (_: Exception) {}
                }
            }
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error cleaning dummy records", e)
        }
    }

    suspend fun purgeAllRecords() {
        dao.deleteAll()
    }
}
