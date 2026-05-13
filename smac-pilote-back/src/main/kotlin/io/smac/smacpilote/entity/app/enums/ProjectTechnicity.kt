/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

enum class ProjectTechnicity(private val index: Int) {
    BASSE(0),
    MOYENNE(1),
    HAUTE(2);

    companion object {
        fun fromIndex(index: Int): ProjectTechnicity {
            for (tech in entries)
                if (tech.index == index)
                    return tech

            throw IllegalArgumentException("Invalid Project Technicity: $index")
        }
    }
}
