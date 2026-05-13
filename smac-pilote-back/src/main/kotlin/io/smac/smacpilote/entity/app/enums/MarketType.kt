/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

import com.fasterxml.jackson.annotation.JsonValue

enum class MarketType(private val label: String) {
    PUBLIC("Public"),
    PRIVATE("Private");

    companion object {
        fun fromString(label: String): MarketType {
            for (type in entries)
                if (type.label == label)
                    return type

            throw IllegalArgumentException("Invalid Market Type: $label")
        }
    }

    @JsonValue
    fun toValue(): String {
        return label
    }
}
