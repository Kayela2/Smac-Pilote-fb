/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

enum class ImageExtension(private val extension: String) {
    PNG("png"),
    JPG("jpg"),
    JPEG("jpeg"),
    WEBP("webp");

    companion object {
        fun fromString(extension: String): ImageExtension {
            for (imgExt in ImageExtension.entries)
                if (imgExt.extension == extension)
                    return imgExt

            throw IllegalArgumentException("Invalid Image Extension: $extension")
        }
    }
}