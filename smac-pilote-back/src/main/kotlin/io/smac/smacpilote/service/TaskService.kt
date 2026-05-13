/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import io.smac.smacpilote.entity.app.Task
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import io.smac.smacpilote.entity.app.request.CreateTaskRequest
import io.smac.smacpilote.entity.app.request.UpdateTaskRequest
import io.smac.smacpilote.exception.NotFoundException
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import java.time.LocalDateTime
import java.util.*

interface TaskService {

    /**
     * @param request new task data
     * @return a created task
     */
    @Throws(Exception::class)
    fun create(request: CreateTaskRequest, childIndex: Int = 0): Task?

    /**
     * @param request new task's data
     * @return created tasks
     */
    @Throws(Exception::class)
    fun create(request: Array<CreateTaskRequest>): Array<Task?>?

    /**
     * @param request child task data
     * @return a created child task
     */
    @Throws(NotFoundException::class, RuntimeException::class)
    fun addChild(taskId: UUID, request: CreateTaskRequest): Task?

    /**
     * @param request child task data
     * @return a created child task
     */
    @Throws(NotFoundException::class)
    fun addChildren(taskId: UUID, request: Array<CreateTaskRequest>): Task?

    /**
     * @param taskId taskId of the task to update data
     * @param request new task's data
     * @return updated task
     */
    @Throws(NotFoundException::class)
    fun update(taskId: UUID, request: UpdateTaskRequest): Task?

    /**
     * @param taskId id of the task to delete
     * @return deletion status
     */
    @Throws(NotFoundException::class)
    fun delete(taskId: UUID): String

    /**
     * @param taskId id of the task to be retrieved
     * @return task with the given id
     */
    @Throws(Exception::class)
    fun getById(taskId: UUID): Task

    /**
     * @param pageable
     * @return
     */
    @Throws(Exception::class)
    fun getAll(pageable: Pageable): Page<Task>

    /**
     * @param site of the tasks to be retrieved
     * @param pageable
     * @return list of tasks with the given site
     */
    @Throws(Exception::class)
    fun getBySite(site: String, pageable: Pageable): Page<Task>

    /**
     * @param anomalyRef of the tasks to be retrieved
     * @param pageable
     * @return list of tasks with the given anomaly reference
     */
    @Throws(Exception::class)
    fun getByAnomalyRef(anomalyRef: String, pageable: Pageable): Page<Task>

    /**
     * @param correctiveAction     of the tasks to be retrieved
     * @param pageable
     * @return list of tasks with the given corrective action
     */
    @Throws(Exception::class)
    fun getByCorrectiveAction(correctiveAction: String, pageable: Pageable): Page<Task>

    /**
     * @param responsible of the tasks to be retrieved
     * @param pageable
     * @return task with the given responsible
     */
    @Throws(Exception::class)
    fun getByResponsible(responsible: String, pageable: Pageable): Page<Task>

    /**
     * @param status     of the tasks to be retrieved
     * @param pageable
     * @return list of projects with the given status
     */
    @Throws(Exception::class)
    fun getByStatus(status: ProcessStatus, pageable: Pageable): Page<Task>

    /**
     * @param dueDate     of the tasks to be retrieved
     * @param pageable
     * @return list of tasks with the given due date
     */
    @Throws(Exception::class)
    fun getByDueDate(dueDate: LocalDateTime, pageable: Pageable): Page<Task>

    /**
     * @param dueDateBefore     of the tasks to be retrieved
     * @param dueDateAfter     of the tasks to be retrieved
     * @param pageable
     * @return list of tasks with the given between due dates
     */
    @Throws(Exception::class)
    fun getByDueDateRange(dueDateAfter: LocalDateTime, dueDateBefore: LocalDateTime, pageable: Pageable): Page<Task>

}
