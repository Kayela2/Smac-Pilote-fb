/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.repository

import io.smac.smacpilote.entity.app.Task
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.time.LocalDateTime
import java.util.*

@Repository
interface TaskRepository : JpaRepository<Task, UUID> {

    @Query("select t from Task t where t.site ilike %:site%")
    fun findBySite(site: String, pageable: Pageable): Page<Task>

    @Query("select t from Task t where t.anomalyRef ilike %:anomalyRef%")
    fun findByAnomalyRef(anomalyRef: String, pageable: Pageable): Page<Task>

    @Query("select t from Task t where t.correctiveAction ilike %:correctiveAction%")
    fun findByCorrectiveAction(correctiveAction: String, pageable: Pageable): Page<Task>

    @Query("select t from Task t where t.responsible ilike %:responsible%")
    fun findByResponsible(responsible: String, pageable: Pageable): Page<Task>

    @Query("select t from Task t where t.dueDate = :dueDate")
    fun findByDueDate(dueDate: LocalDateTime, pageable: Pageable): Page<Task>

    // @Query("select t from Task t where t.dueDate > :dueDateMin and t.dueDate < :dueDateMax")
    fun findByDueDateBetween(dueDateAfter: LocalDateTime, dueDateBefore: LocalDateTime, pageable: Pageable): Page<Task>

    @Query("select t from Task t where t.status = :status")
    fun findByStatus(status: ProcessStatus, pageable: Pageable): Page<Task>
}