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
data class UpdateProjectRequest(
    val name: String? = null,
    val team: String? = null,
    val address: String? = null,
    val progress: Int? = null,
    val status: ProcessStatus? = null
) : Serializable
