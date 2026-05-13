/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.request

import io.smac.smacpilote.entity.app.enums.authorities.Role
import java.io.Serializable

/**
 * DTO for {@link io.smac.smacpilote.entity.metier.Person}
 */
@JvmRecord
data class UpdateProfileRequest(
    val firstName: String?,
    val lastName: String?,
    val role: Role?
) : Serializable
