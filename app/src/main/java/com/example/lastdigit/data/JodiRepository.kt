package com.example.lastdigit.data

import android.util.Log
import com.google.firebase.Timestamp
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.ListenerRegistration
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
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
            val data = mapOf(
                "createdAt" to Timestamp.now(),
                "times" to timesMap
            )
            docRef.set(data)
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error saving to Firestore", e)
        }
    }

    fun startFirestoreSync(scope: CoroutineScope) {
        if (snapshotListener != null) return
        try {
            val sampleJodis = setOf("42", "89", "15", "73", "08", "91", "34", "62", "50", "27")
            snapshotListener = db.collection("jodiData")
                .limit(60)
                .addSnapshotListener { snapshot, error ->
                    if (error != null) {
                        Log.e("JodiRepository", "Firestore snapshot listener error: ${error.code} - ${error.message}")
                        return@addSnapshotListener
                    }

                    if (snapshot != null && !snapshot.isEmpty) {
                        scope.launch(Dispatchers.IO) {
                            val firestoreEntities = snapshot.documents.mapNotNull { doc ->
                                val entity = parseFirestoreDocument(doc.id, doc.data)
                                if (entity != null) {
                                    val matches = listOf(
                                        entity.jodi11AM, entity.jodi12PM,
                                        entity.jodi04PM, entity.jodi07PM, entity.jodi09PM
                                    ).count { it in sampleJodis }
                                    // Never import old auto-generated sample records
                                    if (matches >= 3) {
                                        null
                                    } else {
                                        entity
                                    }
                                } else {
                                    null
                                }
                            }

                            if (firestoreEntities.isNotEmpty()) {
                                for (entity in firestoreEntities) {
                                    dao.insertOrUpdate(entity)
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
        val rawDateStr = if (!dateFromData.isNullOrBlank()) dateFromData else docId

        val parsedDateMs = parseDateToTimestamp(rawDateStr) ?: parseDateToTimestamp(docId)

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
                val rootVal = (data["${key}_jodi"] ?: data["jodi_$key"] ?: data["jodi$key"])?.toString()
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
                val rootVal = (data["${key}_last"] ?: data["last_$key"] ?: data["last$key"])?.toString()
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

    private fun parseDateToTimestamp(dateStr: String): Long? {
        val clean = dateStr.trim()
        val formats = listOf(
            "dd-MM-yy",
            "dd-MM-yyyy",
            "yyyy-MM-dd",
            "MM-dd-yy",
            "d-M-yy",
            "d-M-yyyy",
            "dd/MM/yy",
            "dd/MM/yyyy",
            "yyyy/MM/dd",
            "dd.MM.yy",
            "dd.MM.yyyy"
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

    suspend fun seedInitialDataIfNeeded() {
        // Automatically purge any previously auto-generated dummy sample records across all dates
        cleanAllSampleDummyRecords()
        // NEVER auto-generate dummy values for today or future dates so only manual Admin data appears.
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
                if (matches >= 3) {
                    dao.deleteByDate(rec.date)
                    try {
                        db.collection("jodiData").document(rec.date).delete()
                    } catch (_: Exception) {}
                }
            }
        } catch (e: Exception) {
            Log.e("JodiRepository", "Error cleaning all dummy records", e)
        }
    }

    suspend fun purgeAllRecords() {
        dao.deleteAll()
    }
}
