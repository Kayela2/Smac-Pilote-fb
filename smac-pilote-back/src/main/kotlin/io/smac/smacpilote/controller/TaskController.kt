/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.controller

import io.smac.smacpilote.entity.app.Task
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import io.smac.smacpilote.entity.app.request.CreateTaskRequest
import io.smac.smacpilote.entity.app.request.UpdateTaskRequest
import io.smac.smacpilote.entity.app.response.ErrorResponse
import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.app.response.SuccessResponse
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.service.TaskService
import io.smac.smacpilote.utils.Utilities.Companion.ErrorResponseEntity
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.web.PagedResourcesAssembler
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.time.LocalDateTime
import java.util.*

@RestController
@RequestMapping(path = ["/api/v1/task"])
class TaskController(
    private val taskService: TaskService
) {

    @PostMapping("create")
    fun create(@RequestBody request: CreateTaskRequest): ResponseEntity<Response> {
        return try {
            val task: Task = taskService.create(request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Task created successfully", data = task))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("{taskId}/add-child")
    fun addChild(
        @PathVariable taskId: UUID,
        @RequestBody request: CreateTaskRequest
    ): ResponseEntity<Response> {
        return try {
            val task: Task = taskService.addChild(taskId, request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Child task added successfully", data = task))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: RuntimeException) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("{taskId}/add-children")
    fun addChildren(
        @PathVariable taskId: UUID,
        @RequestBody request: Array<CreateTaskRequest>
    ): ResponseEntity<Response> {
        return try {
            val task: Task = taskService.addChildren(taskId, request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Children tasks added successfully", data = task))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @PutMapping("update/{taskId}")
    fun update(
        @PathVariable taskId: UUID,
        @RequestBody request: UpdateTaskRequest
    ): ResponseEntity<Response> {
        return try {
            val task: Task = taskService.update(taskId, request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.ok(SuccessResponse(message = "Task updated successfully", data = task))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @DeleteMapping("delete/{taskId}")
    fun delete(@PathVariable taskId: UUID): ResponseEntity<Response> {
        return try {
            val response = taskService.delete(taskId)
            if (response == "Task id=[$taskId] deleted") ResponseEntity.ok(SuccessResponse(response, response))
            else ResponseEntity.notFound().build()
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @GetMapping("get/id/{taskId}")
    fun getById(@PathVariable taskId: UUID): ResponseEntity<Response> {
        return try {
            ResponseEntity.ok(SuccessResponse(taskService.getById(taskId), "Task ID [$taskId]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/all")
    fun getAll(pageable: Pageable, assembler: PagedResourcesAssembler<Task>): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getAll(pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(tasks), "Tasks retrieved successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/site/{site}")
    fun getBySite(@PathVariable site: String, pageable: Pageable, assembler: PagedResourcesAssembler<Task>): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getBySite(site, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(tasks), "Tasks with site [$site]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/anomaly-ref/{anomalyRef}")
    fun getByAnomalyRef(
        @PathVariable anomalyRef: String,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Task>
    ): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getByAnomalyRef(anomalyRef, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(tasks), "Tasks with anomaly ref [$anomalyRef]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/corrective-action/{correctiveAction}")
    fun getByCorrectiveAction(
        @PathVariable correctiveAction: String,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Task>
    ): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getByCorrectiveAction(correctiveAction, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(
                SuccessResponse(
                    assembler.toModel(tasks),
                    "Tasks with corrective action [$correctiveAction]"
                )
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/responsible/{responsible}")
    fun getByResponsible(
        @PathVariable responsible: String,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Task>
    ): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getByResponsible(responsible, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(tasks), "Tasks with responsible [$responsible]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/status/{status}")
    fun getByStatus(
        @PathVariable status: ProcessStatus,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Task>
    ): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getByStatus(status, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(tasks), "Tasks with status [$status]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/due-date/{dueDate}")
    fun getByDueDate(
        @PathVariable dueDate: LocalDateTime,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Task>
    ): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getByDueDate(dueDate, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(tasks), "Tasks with due date [$dueDate]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/due-date-range")
    fun getByDueDateRange(
        @RequestParam dueDateAfter: LocalDateTime,
        @RequestParam dueDateBefore: LocalDateTime,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Task>
    ): ResponseEntity<Response> {
        return try {
            val tasks: Page<Task> = taskService.getByDueDateRange(dueDateAfter, dueDateBefore, pageable)
            if (tasks.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(
                SuccessResponse(
                    assembler.toModel(tasks),
                    "Tasks in due date range [$dueDateAfter, $dueDateBefore]"
                )
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

}
