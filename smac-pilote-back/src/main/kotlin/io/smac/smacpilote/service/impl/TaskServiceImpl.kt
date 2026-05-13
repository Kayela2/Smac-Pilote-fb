/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.smac.smacpilote.entity.app.Task
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import io.smac.smacpilote.entity.app.request.CreateTaskRequest
import io.smac.smacpilote.entity.app.request.UpdateTaskRequest
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.repository.TaskRepository
import io.smac.smacpilote.service.TaskService
import io.smac.smacpilote.utils.Utilities.Companion.verifyCreate
import io.smac.smacpilote.utils.Utilities.Companion.verifyUpdate
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.*

@Service
class TaskServiceImpl(
    private val taskRepository: TaskRepository
) : TaskService {

    @Throws(Exception::class)
    override fun create(request: CreateTaskRequest, childIndex: Int): Task? {
        if (!verifyCreate(request)) return null

        val task = Task(
            site = request.site,
            anomalyRef = request.anomalyRef,
            correctiveAction = request.correctiveAction,
            responsible = request.responsible!!,
            startDate = request.startDate,
            dueDate = request.dueDate,
            status = request.status ?: ProcessStatus.INITIALIZED
        )
        task.childIndex = childIndex

        return taskRepository.save(task)
    }

    @Throws(Exception::class)
    override fun create(request: Array<CreateTaskRequest>): Array<Task?>? {
        if (!verifyCreate(request)) return null
        var childIndex = 0
        return request.map { create(it, childIndex++) }.toTypedArray()
    }

    @Throws(NotFoundException::class, RuntimeException::class)
    override fun addChild(taskId: UUID, request: CreateTaskRequest): Task? {
        val taskT: Task = getById(taskId)

        val childT: Task = create(request) ?: return null
        val taskTChildrenCount = taskT.childrenCount()
        childT.childIndex = taskTChildrenCount

        // if (taskTChildrenCount == 0) childT.addPrevious(taskT)

        val child: Task = taskRepository.saveAndFlush(childT)
        if (!taskT.addChild(child)) {
            taskRepository.deleteById(child.id!!)
            throw RuntimeException("Failed to add child to task")
        }
        return taskRepository.save(taskT)
    }

    @Throws(NotFoundException::class)
    override fun addChildren(
        taskId: UUID,
        request: Array<CreateTaskRequest>
    ): Task? {
        val taskT: Task = getById(taskId)

        request.forEach { addChild(taskId, it) }
        return taskT
    }

    @Throws(NotFoundException::class)
    override fun update(taskId: UUID, request: UpdateTaskRequest): Task? {
        if (!verifyUpdate(request)) return null

        val task: Task = getById(taskId)

        if (request.site != null && request.site != task.site) task.site = request.site
        if (request.anomalyRef != null && request.anomalyRef != task.anomalyRef) task.anomalyRef = request.anomalyRef
        if (request.correctiveAction != null && request.correctiveAction != task.correctiveAction) task.correctiveAction = request.correctiveAction
        if (request.responsible != null && request.responsible != task.responsible) task.responsible = request.responsible
        if (request.dueDate != null && request.dueDate != task.dueDate) task.dueDate = request.dueDate
        if (request.status != null && request.status != task.status) task.status = request.status

        return taskRepository.save(task)
    }

    @Throws(NotFoundException::class)
    override fun delete(taskId: UUID): String {
        val id: UUID = getById(taskId).id ?: throw NotFoundException("Task with id=[$taskId] not found")

        taskRepository.deleteById(id)
        return "Task id=[$taskId] deleted"
    }

    @Throws(Exception::class)
    override fun getById(taskId: UUID): Task {
        return taskRepository.findById(taskId).orElseThrow { NotFoundException("Task with id=[$taskId] not found") }
    }

    @Throws(Exception::class)
    override fun getAll(pageable: Pageable): Page<Task> {
        return taskRepository.findAll(pageable)
    }

    @Throws(Exception::class)
    override fun getBySite(site: String, pageable: Pageable): Page<Task> {
        return taskRepository.findBySite(site, pageable)
    }

    @Throws(Exception::class)
    override fun getByAnomalyRef(
        anomalyRef: String,
        pageable: Pageable
    ): Page<Task> {
        return taskRepository.findByAnomalyRef(anomalyRef, pageable)
    }

    @Throws(Exception::class)
    override fun getByCorrectiveAction(
        correctiveAction: String,
        pageable: Pageable
    ): Page<Task> {
        return taskRepository.findByCorrectiveAction(correctiveAction, pageable)
    }

    @Throws(Exception::class)
    override fun getByResponsible(
        responsible: String,
        pageable: Pageable
    ): Page<Task> {
        return taskRepository.findByResponsible(responsible, pageable)
    }

    @Throws(Exception::class)
    override fun getByStatus(
        status: ProcessStatus,
        pageable: Pageable
    ): Page<Task> {
        return taskRepository.findByStatus(status, pageable)
    }

    @Throws(Exception::class)
    override fun getByDueDate(
        dueDate: LocalDateTime,
        pageable: Pageable
    ): Page<Task> {
        return taskRepository.findByDueDate(dueDate, pageable)
    }

    @Throws(Exception::class)
    override fun getByDueDateRange(
        dueDateAfter: LocalDateTime,
        dueDateBefore: LocalDateTime,
        pageable: Pageable
    ): Page<Task> {
        return taskRepository.findByDueDateBetween(dueDateAfter, dueDateBefore, pageable)
    }
}