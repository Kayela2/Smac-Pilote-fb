/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.response

import io.smac.smacpilote.entity.app.model.UserProfile

@JvmRecord
data class AuthenticationResponse(
    val token: String?,
    val refreshToken: String?,
    val user: UserProfile?
)

