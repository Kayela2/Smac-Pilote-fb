/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

enum class Gender(private val code: Char) {
    MALE('M'),
    FEMALE('F');

    companion object {
        fun fromChar(code: Char): Gender {
            for (gender in entries)
                if (gender.code == code)
                    return gender

            throw IllegalArgumentException("Invalid Gender: $code")
        }
    }
}
