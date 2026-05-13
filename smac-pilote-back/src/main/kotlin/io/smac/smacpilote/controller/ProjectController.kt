/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.controller

import io.smac.smacpilote.entity.app.Project
import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import io.smac.smacpilote.entity.app.request.*
import io.smac.smacpilote.entity.app.response.ErrorResponse
import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.app.response.SuccessResponse
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.service.ProjectService
import io.smac.smacpilote.utils.Utilities.Companion.ErrorResponseEntity
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.web.PagedResourcesAssembler
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.util.*

@RestController
@RequestMapping(path = ["/api/v1/project"])
class ProjectController(
    private val projectService: ProjectService
) {

    @PostMapping("create")
    fun create(@RequestBody request: CreateProjectRequest): ResponseEntity<Response> {
        try {
            val project: Project =
                projectService.create(request) ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))

            return ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Project created successfully", data = project))
        } catch (e: AlreadyExistException) {
            return ErrorResponseEntity(e, HttpStatus.CONFLICT)
        }
    }

    @PostMapping("create/mass")
    fun create(@RequestBody request: Array<CreateProjectRequest>): ResponseEntity<Response> {
        return try {
            val projects: Array<Project?> =
                projectService.create(request) ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))

            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Projects created successfully", data = projects))
        } catch (e: AlreadyExistException) {
            ErrorResponseEntity(e, HttpStatus.CONFLICT)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("create/{projectId}/task")
    fun create(@PathVariable projectId: UUID, @RequestBody request: Array<CreateTaskRequest>): ResponseEntity<Response> {
        return try {
            val project: Project =
                projectService.createTasks(projectId, request) ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))

            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Tasks created successfully", data = project))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PutMapping("update/{projectId}")
    fun update(
        @PathVariable projectId: UUID,
        @RequestBody request: UpdateProjectRequest
    ): ResponseEntity<Response> {
        try {
            val project: Project =
                projectService.update(projectId, request) ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))

            return ResponseEntity.ok(SuccessResponse(message = "Project updated successfully", data = project))
        } catch (e: AlreadyExistException) {
            return ErrorResponseEntity(e, HttpStatus.CONFLICT)
        } catch (e: NotFoundException) {
            return ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @PatchMapping("update/{projectId}/status/{status}")
    fun update(
        @PathVariable projectId: UUID,
        @PathVariable status: ProcessStatus
    ): ResponseEntity<Response> {
        return try {
            val project: Project = projectService.update(projectId, status)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.ok(SuccessResponse(message = "Project's status updated successfully", data = project))
        } catch (e: IllegalArgumentException) {
            ErrorResponseEntity(e, HttpStatus.NOT_ACCEPTABLE)
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @PutMapping("update/{projectId}/details")
    fun update(
        @PathVariable projectId: UUID,
        @RequestBody request: UpdateProjectDetailsRequest
    ): ResponseEntity<Response> {
        return try {
            val project: Project = projectService.update(projectId, request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.ok(SuccessResponse(message = "Project' details updated successfully", data = project))
        } catch (e: IllegalArgumentException) {
            ErrorResponseEntity(e, HttpStatus.NOT_ACCEPTABLE)
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @PatchMapping("update/{projectId}/stakeholders/ids")
    fun addProjectStakeholdersByIds(
        @PathVariable projectId: UUID,
        @RequestBody stakeholderIds: Array<UUID>
    ): ResponseEntity<Response> {
        return try {
            val project: Project = projectService.addProjectStakeholders(projectId, *stakeholderIds)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.ok(SuccessResponse(message = "Stakeholders added successfully", data = project))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        }
    }

    @PatchMapping("update/{projectId}/stakeholders/create")
    fun addProjectStakeholdersByData(
        @PathVariable projectId: UUID,
        @RequestBody stakeholders: Array<CreateStakeholderRequest>
    ): ResponseEntity<Response> {
        return try {
            val project: Project = projectService.addProjectStakeholders(projectId, *stakeholders)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.ok(SuccessResponse(message = "Stakeholders created and added successfully", data = project))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: IllegalArgumentException) {
            ErrorResponseEntity(e, HttpStatus.NOT_ACCEPTABLE)
        }
    }

    @DeleteMapping("delete/{projectId}")
    fun delete(@PathVariable projectId: UUID): ResponseEntity<Response> {
        return try {
            val response = projectService.delete(projectId)
            if (response == "Project id=[$projectId] deleted") ResponseEntity.ok(SuccessResponse(response, response))
            else ResponseEntity.notFound().build()
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/id/{projectId}")
    fun getById(@PathVariable projectId: UUID): ResponseEntity<Response> {
        return try {
            val user = projectService.getById(projectId)
            ResponseEntity.ok(SuccessResponse(user, "Project ID [$projectId]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/all")
    fun getAll(
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Project>
    ): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getAll(pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel( projects), "Projects Retrieved Successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/{projectId}/stake-holders")
    fun getStakeHolders(
        @PathVariable projectId: UUID, pageable: Pageable,
        assembler: PagedResourcesAssembler<Project>
    ): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getStakeHolders(projectId, pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel( projects), "Projects Retrieved Successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/{projectId}/stake-holders-2")
    fun getStakeHoldersV2(@PathVariable projectId: UUID): ResponseEntity<Response> {
        return try {
            val stakeholders: Set<Stakeholder> = projectService.getStakeHoldersV2(projectId)
            if (stakeholders.isEmpty())
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(stakeholders, "Projects Retrieved Successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/code-otp/{codeOTP}")
    fun getByCodeOTP(@PathVariable codeOTP: Int): ResponseEntity<Response> {
        return try {
            val user = projectService.getByCodeOTP(codeOTP)
            ResponseEntity.ok(SuccessResponse(user, "Project OTP Code [$codeOTP]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/name/{name}")
    fun getByName(@PathVariable name: String): ResponseEntity<Response> {
        return try {
            val user = projectService.getByName(name)
            ResponseEntity.ok(SuccessResponse(user, "Project Name [$name]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/team/{team}")
    fun getByTeam(@PathVariable team: String, pageable: Pageable, assembler: PagedResourcesAssembler<Project>): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getByTeam(team, pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse( assembler.toModel(projects), "Projects with given team [$team] Retrieved Successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/status/{status}")
    fun getByStatus(@PathVariable status: ProcessStatus, pageable: Pageable, assembler: PagedResourcesAssembler<Project>): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getByStatus(status, pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(
                SuccessResponse(
                    assembler.toModel(projects),
                    "Projects with given status [$status] Retrieved Successfully"
                )
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/client/{client}")
    fun getByClient(@PathVariable client: String, pageable: Pageable, assembler: PagedResourcesAssembler<Project>): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getByCLient(client, pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(
                SuccessResponse(
                    assembler.toModel(projects),
                    "Projects with given client [$client] Retrieved Successfully"
                )
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/progress/{progress}")
    fun getByProgress(@PathVariable progress: Int, pageable: Pageable, assembler: PagedResourcesAssembler<Project>): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getByProgress(progress, pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(
                SuccessResponse(
                    assembler.toModel(projects),
                    "Projects with given progress [$progress] Retrieved Successfully"
                )
            )
        } catch (e: IllegalArgumentException) {
            ErrorResponseEntity(e, HttpStatus.NOT_ACCEPTABLE)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/progress-range")
    fun getByProgressRange(
        @RequestParam(defaultValue = "0") progressFrom: Int,
        @RequestParam(defaultValue = "100") progressTo: Int,
        pageable: Pageable,
        assembler: PagedResourcesAssembler<Project>
    ): ResponseEntity<Response> {
        return try {
            val projects: Page<Project> = projectService.getByProgressRange(progressFrom, progressTo, pageable)
            if (projects.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(
                SuccessResponse(
                    assembler.toModel(projects),
                    "Projects in given progress range [($progressFrom, $progressTo)] Retrieved Successfully"
                )
            )
        } catch (e: IllegalArgumentException) {
            ErrorResponseEntity(e, HttpStatus.NOT_ACCEPTABLE)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

}