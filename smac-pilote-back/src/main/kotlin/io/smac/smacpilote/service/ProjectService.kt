/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import io.smac.smacpilote.entity.app.Project
import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import io.smac.smacpilote.entity.app.request.*
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.exception.NotFoundException
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import java.util.*

interface ProjectService {

    /**
     * @param request new project's data
     * @return created project
     */
    @Throws(AlreadyExistException::class)
    fun create(request: CreateProjectRequest): Project?

    /**
     * @param request new projects's data
     * @return created projects
     */
    @Throws(AlreadyExistException::class)
    fun create(request: Array<CreateProjectRequest>): Array<Project?>?

    /**
     * @param projectId projectId of the project to update data
     * @param request new project's data
     * @return updated project
     */
    @Throws(AlreadyExistException::class, NotFoundException::class)
    fun update(projectId: UUID, request: UpdateProjectRequest): Project?

    /**
     * @param projectId id of the project to update the status
     * @param status new status of the project
     * @return updated project
     */
    @Throws(IllegalArgumentException::class, NotFoundException::class)
    fun update(projectId: UUID, status: ProcessStatus): Project?

    /**
     * @param projectId projectId of the project to update details
     * @param request new project's details
     * @return updated project
     */
    @Throws(NotFoundException::class)
    fun update(projectId: UUID, request: UpdateProjectDetailsRequest): Project?

    /**
     * @param projectId id of the project to add stakeholders
     * @param stakeholderIds stakeholders to be added
     * @return updated project
     */
    @Throws(NotFoundException::class)
    fun addProjectStakeholders(projectId: UUID, vararg stakeholderIds: UUID): Project?

    /**
     * @param projectId id of the project to add stakeholders
     * @param stakeholders stakeholder's data to be created and added
     * @return updated project
     */
    @Throws(NotFoundException::class, IllegalArgumentException::class)
    fun addProjectStakeholders(projectId: UUID, vararg stakeholders: CreateStakeholderRequest): Project?

    /**
     * @param projectId id of the project to delete
     * @return deletion status
     */
    @Throws(NotFoundException::class)
    fun delete(projectId: UUID): String

    /**
     * @param projectId id of the project to be retrieved
     * @return project with the given id
     */
    @Throws(NotFoundException::class)
    fun getById(projectId: UUID): Project

    /**
     * @param codeOTP of the project to be retrieved
     * @return project with the given codeOTP
     */
    @Throws(NotFoundException::class)
    fun getByCodeOTP(codeOTP: Int): Project

    /**
     * @param pageable
     * @return
     */
    @Throws(Exception::class)
    fun getAll(pageable: Pageable): Page<Project>

    /**
     * @param projectName of the projects to be retrieved
     * @return list of projects with the given projectName
     */
    @Throws(NotFoundException::class)
    fun getByName(projectName: String): Project

    /**
     * @param teamName of the projects to be retrieved
     * @param pageable
     * @return list of projects with the given teamName
     */
    @Throws(Exception::class)
    fun getByTeam(teamName: String, pageable: Pageable): Page<Project>

    /**
     * @param status     of the projects to be retrieved
     * @param pageable
     * @return list of projects with the given status
     */
    @Throws(Exception::class)
    fun getByStatus(status: ProcessStatus, pageable: Pageable): Page<Project>

    /**
     * @param client of the projects to be retrieved
     * @param pageable
     * @return project with the given client
     */
    @Throws(Exception::class)
    fun getByCLient(client: String, pageable: Pageable): Page<Project>

    /**
     * @param progress of the projects to be retrieved
     * @param pageable
     * @return project with the given progress
     */
    @Throws(IllegalArgumentException::class)
    fun getByProgress(progress: Int, pageable: Pageable): Page<Project>

    /**
     * @param progressFrom of the projects to be retrieved
     * @param progressTo of the projects to be retrieved
     * @param pageable
     * @return project in the given progress range
     */
    @Throws(IllegalArgumentException::class)
    fun getByProgressRange(progressFrom: Int, progressTo: Int, pageable: Pageable): Page<Project>

    /**
     * @param projectId id of the project to get stakeholders
     * @param pageable
     * @return project's stakeholders
     */
    @Throws(NotFoundException::class)
    fun getStakeHolders(projectId: UUID, pageable: Pageable): Page<Project>

    /**
     * @param projectId id of the project to get stakeholders
     * @return project's stakeholders
     */
    @Throws(NotFoundException::class)
    fun getStakeHoldersV2(projectId: UUID): Set<Stakeholder>

    /**
     * @param projectId id of the project to create tasks
     * @param request new tasks's data
     * @return created project's tasks
     */
    @Throws(NotFoundException::class)
    fun createTasks(projectId: UUID, request: Array<CreateTaskRequest>): Project?

}
