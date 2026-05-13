/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums

import com.fasterxml.jackson.annotation.JsonValue

enum class StakeholderPole(private val pole: String) {
    BUREAU_DE_CONTROLE("BUREAU DE CONTRÔLE"),
    OPX("OPX"),
    COORDINATEUR("COORDINATEUR"),
    DESTINATAIRE("DESTINATAIRE"),
    MOE_EXE("MOE EXE"),
    ENTREPRISE_GENERALE("ENTREPRISE GENERALE"),
    BE_ETUDES("BE ETUDES"),
    ECONOMISTE("ECONOMISTE");

    companion object {
        fun fromString(pole: String?): StakeholderPole {
            for (stakeH in StakeholderPole.entries)
                if (stakeH.pole == pole)
                    return stakeH

            throw IllegalArgumentException("Invalid Stakeholder Pole: $pole")
        }
    }

    @JsonValue
    fun toValue(): String {
        return pole
    }
}
