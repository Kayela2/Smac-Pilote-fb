/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app

import io.smac.smacpilote.entity.app.enums.StakeholderPole
import jakarta.persistence.*
import org.hibernate.annotations.CreationTimestamp
import org.hibernate.annotations.UpdateTimestamp
import java.time.LocalDateTime
import java.util.*

@Entity
@Table(name = "stake_holder")
class Stakeholder(

    @Enumerated(EnumType.STRING)
    var typePole: StakeholderPole,

    @Column(name = "num_sap", unique = true)
    var numSAP: Int,

    @Column(name = "full_name")
    var fullName: String,

    @Column(name = "mail", unique = true)
    var mail: String? = null,

    @Column(name = "phone", unique = true)
    var phone: String? = null

) {

    constructor(fullName: String) : this(StakeholderPole.OPX, 0, fullName, null, null)

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    var id: UUID? = null

    @Column(name = "address")
    var address: String? = null

    @CreationTimestamp
    @Column(updatable = false, name = "created_at")
    var createdAt: LocalDateTime? = null

    @UpdateTimestamp
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null

}