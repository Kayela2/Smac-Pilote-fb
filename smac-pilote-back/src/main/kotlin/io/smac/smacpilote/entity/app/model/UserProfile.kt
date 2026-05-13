/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.model

import io.smac.smacpilote.entity.app.enums.authorities.Role

/**
 * DTO for {@link io.smac.smacpilote.entity.metier.User}
 */
data class UserProfile (

    val role: Role? = null,

    val matricule: Int? = null,

    val lastName: String? = null,

    val firstName: String? = null,

)
