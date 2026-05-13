package io.smac.smacpilote.entity.app.request

import io.smac.smacpilote.entity.app.enums.MarketType
import io.smac.smacpilote.entity.app.enums.ProjectTechnicity
import io.smac.smacpilote.entity.app.enums.ProjectType
import java.io.Serializable
import java.time.LocalDateTime
import java.time.LocalTime

/**
 * DTO for {@link io.smac.smacpilote.entity.app.ProjectDetails}
 */
@JvmRecord
data class UpdateProjectDetailsRequest(
    val client: String? = null,
    val finalClient: String? = null,
    val address: String? = null,
    val contact: String? = null,
    val responsible: String? = null,
    val architecturalDesign: String? = null,
    val startDate: LocalDateTime? = null,
    val expectedEndDate: LocalDateTime? = null,
    val offerSubmissionDate: LocalDateTime? = null,
    val responseDeadline: LocalTime? = null,
    val targetDateSMACWork: LocalDateTime? = null,
    val marketType: MarketType? = null,
    val projectType: ProjectType? = null,
    val siteVisit: Boolean = false,
    val clusterQuote: String? = null,
    val needDelegatedAuthority: Boolean = false,
    val technicity: ProjectTechnicity? = null,
    val linkToAo: String? = null,
    val technicalDescription: String? = null
) : Serializable