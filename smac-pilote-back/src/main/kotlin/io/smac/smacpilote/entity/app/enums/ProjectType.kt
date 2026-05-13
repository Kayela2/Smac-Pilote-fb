/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

import com.fasterxml.jackson.annotation.JsonValue

enum class ProjectType(private val label: String) {
    NEW("Neuf"),
    REFURBISHED("Refection");

    companion object {
        fun fromString(label: String): ProjectType {
            for (type in entries)
                if (type.label == label)
                    return type

            throw IllegalArgumentException("Invalid Project Type: $label")
        }
    }

    @JsonValue
    fun toValue(): String {
        return label
    }
}
