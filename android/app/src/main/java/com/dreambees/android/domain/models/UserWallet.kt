package com.dreambees.android.domain.models

data class UserWallet(
    val tier: String = "free",
    val zaps: Double? = 10.0,
) {
    val hasUnlimitedCredits: Boolean = zaps == null

    fun displayText(): String = if (hasUnlimitedCredits) {
        "Unlimited credits"
    } else {
        "${zaps?.toInt() ?: 0} Zaps left"
    }
}