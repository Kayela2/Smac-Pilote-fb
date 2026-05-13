/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.repository

import io.smac.smacpilote.entity.app.enums.authorities.Role
import io.smac.smacpilote.entity.metier.User
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface UserRepository : JpaRepository<User, UUID> {

    @Query("select u from User u where u.matricule = :matricule")
    fun findByMatricule(matricule: Int?): Optional<User>

    @Query("select u from User u where u.phone ilike %?1%")
    fun findByPhone(phone: String, pageable: Pageable): Page<User>

    @Query("select u from User u where u.role = ?1")
    fun findByRole(role: Role, pageable: Pageable): Page<User>

}