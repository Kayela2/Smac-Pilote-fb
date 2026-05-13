/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

enum class DocumentExtension(private val extension: String) {
    DOC("doc"),
    PDF("pdf"),
    DOCX("docx");

    companion object {
        fun fromString(extension: String): DocumentExtension {
            for (docExt in DocumentExtension.entries)
                if (docExt.extension == extension)
                    return docExt

            throw IllegalArgumentException("Invalid Document Extension: $extension")
        }
    }
}