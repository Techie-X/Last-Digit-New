package com.example.lastdigit.data

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "jodi_records")
data class JodiEntity(
    @PrimaryKey val date: String, // e.g. "22-07-26"
    val jodi11AM: String = "",
    val last11AM: String = "",
    val jodi12PM: String = "",
    val last12PM: String = "",
    val jodi04PM: String = "",
    val last04PM: String = "",
    val jodi07PM: String = "",
    val last07PM: String = "",
    val jodi09PM: String = "",
    val last09PM: String = "",
    val createdAt: Long = System.currentTimeMillis()
)
