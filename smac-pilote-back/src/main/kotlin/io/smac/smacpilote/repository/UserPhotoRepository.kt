/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.repository

import io.smac.smacpilote.entity.app.UserPhoto
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface UserPhotoRepository : JpaRepository<UserPhoto, UUID> {

    @Query("select up from UserPhoto up where up.matricule = :matricule")
    fun findByMatricule(matricule: Int): Optional<UserPhoto>
}