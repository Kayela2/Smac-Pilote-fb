package io.smac.smacpilote.entity.app.request

import io.smac.smacpilote.entity.app.enums.StakeholderPole
import java.io.Serializable

/**
 * DTO for {@link io.smac.smacpilote.entity.app.Stakeholder}
 */
@JvmRecord
data class CreateStakeholderRequest(
    val typePole: StakeholderPole? = null,
    val numSAP: Int = 0,
    val fullName: String? = null,
    val mail: String? = null,
    val phone: String? = null,
    val address: String? = null
) : Serializable