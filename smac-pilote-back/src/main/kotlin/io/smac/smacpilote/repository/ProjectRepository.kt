/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.repository

import io.smac.smacpilote.entity.app.Project
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface ProjectRepository : JpaRepository<Project, UUID> {

    @Query("select p from Project p where p.name ilike %:name%")
    fun findByName(name: String): Optional<Project>

    @Query("select p from Project p where p.codeOTP = :codeOTP")
    fun findByCodeOTP(codeOTP: Int): Optional<Project>

    @Query("select p from Project p where p.team ilike %:team%")
    fun findByTeam(team: String, pageable: Pageable): Page<Project>

    @Query("select p from Project p where p.status = :status")
    fun findByStatus(status: ProcessStatus, pageable: Pageable): Page<Project>

    @Query("select p from Project p where p.client ilike %:client%")
    fun findByClient(client: String, pageable: Pageable): Page<Project>

    @Query("select p from Project p where p.progress = :progress")
    fun findByProgress(progress: Int, pageable: Pageable): Page<Project>

    @Query("select p from Project p where p.progress < :progressAfter and p.progress > :progressBefore")
    fun findByProgressBetween(progressAfter: Int, progressBefore: Int, pageable: Pageable): Page<Project>

    @Query("select p.stakeholders from Project p where p.id = :projectId")
    fun findAllStakeholders(projectId: UUID, pageable: Pageable): Page<Project>

}