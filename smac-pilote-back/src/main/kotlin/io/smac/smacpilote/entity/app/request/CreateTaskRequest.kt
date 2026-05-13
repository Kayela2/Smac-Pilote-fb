/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.request

import io.smac.smacpilote.entity.app.enums.ProcessStatus
import java.io.Serializable
import java.time.LocalDateTime

/**
 * DTO for {@link io.smac.smacpilote.entity.app.Task}
 */
@JvmRecord
data class CreateTaskRequest(
    val site: String? = null,
    val anomalyRef: String? = null,
    val correctiveAction: String? = null,
    val responsible: String? = null,
    val startDate: LocalDateTime? = null,
    val dueDate: LocalDateTime? = null,
    val status: ProcessStatus? = null
) : Serializable
