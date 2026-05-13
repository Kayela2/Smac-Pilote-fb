/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.request

import io.smac.smacpilote.entity.app.enums.ProcessStatus
import java.io.Serializable

/**
 * DTO for {@link io.smac.smacpilote.entity.app.Project}
 */
@JvmRecord
data class CreateProjectRequest(
    val codeOTP: Int = 0,
    val name: String? = null,
    val team: String? = null,
    val client: String? = null,
    val address: String? = null,
    val progress: Float? = null,
    val status: ProcessStatus? = null
) : Serializable
