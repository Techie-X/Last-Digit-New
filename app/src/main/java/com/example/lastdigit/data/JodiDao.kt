package com.example.lastdigit.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface JodiDao {
    @Query("SELECT * FROM jodi_records ORDER BY createdAt DESC")
    fun getAllRecords(): Flow<List<JodiEntity>>

    @Query("SELECT * FROM jodi_records WHERE date = :date LIMIT 1")
    suspend fun getRecordByDate(date: String): JodiEntity?

    @Query("SELECT * FROM jodi_records")
    suspend fun getAllRecordsList(): List<JodiEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertOrUpdate(record: JodiEntity)

    @Query("DELETE FROM jodi_records WHERE date = :date")
    suspend fun deleteByDate(date: String)

    @Query("DELETE FROM jodi_records")
    suspend fun deleteAll()

    @Query("SELECT COUNT(*) FROM jodi_records")
    suspend fun getCount(): Int
}
