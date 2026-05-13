/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.metier

import io.smac.smacpilote.entity.app.enums.Gender
import io.smac.smacpilote.entity.app.enums.authorities.Role
import jakarta.persistence.*

@Entity
@Table(name = "person")
@Inheritance(strategy = InheritanceType.JOINED)
class Person(

    @Column(name = "last_name", nullable = false)
    var lastName: String? = null,

    @Column(name = "first_name")
    var firstName: String? = null,

    @Enumerated(EnumType.STRING)
    var gender: Gender? = null,

    role: Role? = Role.USER
) : User(role = role) {
    constructor(lastName: String?) : this(lastName, "", null, Role.USER)
}