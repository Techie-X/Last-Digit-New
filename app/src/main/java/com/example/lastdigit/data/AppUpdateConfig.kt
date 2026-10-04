package com.example.lastdigit.data

data class AppUpdateConfig(
    val minVersionCode: Long = 1,
    val latestVersionCode: Long = 47,
    val latestVersionName: String = "4.7",
    val updateTitle: String = "Update Available",
    val updateMessage: String = "A new version of LAST DIGIT is available on Google Play. Please update now to continue enjoying fast and accurate results.",
    val isMandatory: Boolean = false,
    val playStoreUrl: String = "https://play.google.com/store/apps/details?id=jp.lastdigit.com"
)
