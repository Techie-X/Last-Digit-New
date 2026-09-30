# LAST DIGIT - Android Application

A native Android application built with **Kotlin**, **Jetpack Compose**, and **Room Database**, rewritten from the original web application.

## Features

- **First Prize Last Jodi Number**: Search and view 2-digit lottery result entries across 5 daily time slots (`11 AM`, `12 PM`, `04 PM`, `07 PM`, `09 PM`).
- **First Prize Last Number**: Search and view single-digit lottery result entries across daily time slots.
- **Lucky Number Search**: 9x9 grid search visualization with dynamic background crosshair highlights and digit length scaling.
- **Number Pattern**: Visual circular pattern diagram with quick action links.
- **Lucky Number**: Daily seeded pseudo-random lucky numbers `(a)`, `(b)`, `(c)`, `(d)` based on current date.
- **Number Combinations**: Permutation generator for numbers up to 4 digits.
- **Admin Panel**: Manage daily Jodi and Last Number entries with local Room persistence.
- **Privacy Policy**: Compliance documentation and disclaimer details.

## Tech Stack

- **Language**: Kotlin 2.1.0
- **UI Framework**: Jetpack Compose (Material Design 3)
- **Database**: AndroidX Room with KSP
- **Navigation**: Jetpack Navigation Compose with KotlinX Serialization
- **Architecture**: MVVM with Kotlin Coroutines and StateFlow
