/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

import com.fasterxml.jackson.annotation.JsonValue

enum class ProcessStatus(private val status: String) {

    PLANNED("Planifié"),
    INITIALIZED("Initialisé"),
    IN_PROGRESS("En cours"),
    PENDING("En attente"),
    NOT_STARTED("Pas commencé"),
    COMPLETE("Terminé"),
    CANCELED("Annulé"),
    ACCEPTED("Accepté"),
    REFUSED("Refusé");

    companion object {
        fun fromString(status: String?): ProcessStatus {
            for (processStatus in entries)
                if (processStatus.status == status)
                    return processStatus

            throw IllegalArgumentException("Invalid ProcessStatus: $status")
        }
    }

    @JsonValue
    fun toValue(): String {
        return status
    }
}