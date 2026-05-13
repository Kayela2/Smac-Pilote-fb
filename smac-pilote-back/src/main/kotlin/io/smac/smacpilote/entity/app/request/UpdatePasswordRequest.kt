/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.request

import java.io.Serializable

@JvmRecord
data class UpdatePasswordRequest(
    val oldPassword: String?, val newPassword: String?
) : Serializable
