/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

enum class MessageType {
    SUCCESS, ERROR, WARNING, INFO;

    companion object {
        fun fromString(messageType: String?): MessageType {
            for (type in entries)
                if (type.name.equals(messageType, ignoreCase = true))
                    return type

            throw IllegalArgumentException("MessageType invalide : $messageType")
        }
    }
}
