/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.smac.smacpilote.entity.app.Project
import io.smac.smacpilote.entity.app.ProjectDetails
import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.ProcessStatus
import io.smac.smacpilote.entity.app.request.*
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.repository.ProjectRepository
import io.smac.smacpilote.service.ProjectService
import io.smac.smacpilote.service.StakeholderService
import io.smac.smacpilote.service.TaskService
import io.smac.smacpilote.utils.Utilities
import io.smac.smacpilote.utils.Utilities.Companion.verifyCreate
import io.smac.smacpilote.utils.Utilities.Companion.verifyUpdate
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import java.util.*

@Service
class ProjectServiceImpl(
    private val projectRepository: ProjectRepository,
    private val stakeholderService: StakeholderService,
    private val taskService: TaskService
) : ProjectService {

    @Throws(AlreadyExistException::class)
    override fun create(request: CreateProjectRequest): Project? {
        if (!verifyCreate(request)) return null

        try {
            if (request.codeOTP == getByCodeOTP(request.codeOTP).codeOTP)
                throw AlreadyExistException("Project with given OTP ${request.codeOTP} already exist")
        } catch (e: NotFoundException) {
            Utilities.logException(e)
        }

        try {
            if (request.name == getByName(request.name!!).name)
                throw AlreadyExistException("Project with given name ${request.name} already exist")
        } catch (e: NotFoundException) {
            Utilities.logException(e)
        }

        /*
                request.codeOTP?.let { getByCodeOTP(it) }?.let {
                    if (it.isPresent) throw AlreadyExistException("Project with given codeOTP ${it.get().codeOTP} already exist")
                }

                request.name?.let { getByName(it) }?.let {
                    if (it.isPresent) throw AlreadyExistException("Project with given name ${it.get().name} already exist")
                }
        */

        val project = Project(
            codeOTP = request.codeOTP,
            name = request.name,
            team = request.team,
            client = request.client,
            address = request.address,
            progress = request.progress ?: 0f,
            status = request.status ?: ProcessStatus.INITIALIZED
        )

        return projectRepository.save(project)
    }

    @Throws(AlreadyExistException::class)
    override fun create(request: Array<CreateProjectRequest>): Array<Project?>? {
        if (!verifyCreate(request)) return null
        return request.map { create(it) }.toTypedArray()
    }

    @Throws(AlreadyExistException::class, NotFoundException::class)
    override fun update(projectId: UUID, request: UpdateProjectRequest): Project? {
        if (!verifyUpdate(request)) return null

        val project: Project = getById(projectId)

        if (request.name != null) {
            getByName(request.name).let {
                if (it.id != projectId)
                    throw AlreadyExistException("Project with given name ${it.name} already exist")
            }
            if (request.name != project.name)
                project.name = request.name
        }
        if (request.team != null && request.team != project.name) project.team = request.team
        if (request.address != null && request.address != project.address) project.address = request.address

        return projectRepository.save(project)
    }

    @Throws(NotFoundException::class)
    override fun update(
        projectId: UUID,
        request: UpdateProjectDetailsRequest
    ): Project? {
        val project: Project = getById(projectId)
        val projectDetails = project.projectDetails ?: ProjectDetails(
            client = request.client,
            finalClient = request.finalClient,
            address = request.address,
            contact = request.contact,
            responsible = request.responsible,
            architecturalDesign = request.architecturalDesign,
            startDate = request.startDate,
            expectedEndDate = request.expectedEndDate,
            offerSubmissionDate = request.offerSubmissionDate,
            responseDeadline = request.responseDeadline,
            targetDateSMACWork = request.targetDateSMACWork,
            marketType = request.marketType,
            projectType = request.projectType,
            siteVisit = request.siteVisit,
            clusterQuote = request.clusterQuote,
            needDelegatedAuthority = request.needDelegatedAuthority,
            technicity = request.technicity,
            linkToAo = request.linkToAo,
            technicalDescription = request.technicalDescription
        )
        projectDetails.id = project.projectDetails?.id
        project.projectDetails = projectDetails

        return projectRepository.save(project)
    }

    @Throws(IllegalArgumentException::class, NotFoundException::class)
    override fun update(
        projectId: UUID,
        status: ProcessStatus
    ): Project? {
        if (status !in ProcessStatus.entries) throw IllegalArgumentException("Status [$status] not in ${ProcessStatus.entries}")

        val project: Project = getById(projectId)

        if (project.status != status) project.status = status

        return projectRepository.save(project)
    }

    @Throws(NotFoundException::class)
    override fun addProjectStakeholders(projectId: UUID, vararg stakeholderIds: UUID): Project? {
        val project: Project = getById(projectId)

        val stakeholders: List<Stakeholder> =
            stakeholderIds.toSet().map { stakeholderService.getById(it) }

        // val addingResponse = stakeholders.map { project.addStakeholder(it) }.all { it }
        stakeholders.forEach { project.addStakeholder(it) }

        return projectRepository.save(project)
    }

    @Throws(NotFoundException::class, IllegalArgumentException::class)
    override fun addProjectStakeholders(projectId: UUID, vararg stakeholders: CreateStakeholderRequest): Project? {
        val project: Project = getById(projectId)

        val request: Array<CreateStakeholderRequest> = stakeholders.toList().toTypedArray()
        if (!verifyCreate(request)) return null

        val stakeholdersTemp = stakeholderService.create(request)?.filterNotNull()?.toSet()
            ?: throw IllegalArgumentException("Invalid Stakeholders datas !")

        stakeholdersTemp.forEach { project.addStakeholder(it) }

        return projectRepository.save(project)
    }

    @Throws(NotFoundException::class)
    override fun delete(projectId: UUID): String {
        val id: UUID = getById(projectId).id ?: throw NotFoundException("Project with id=[$projectId] not found")

        projectRepository.deleteById(id)
        return "Project id=[$projectId] deleted"
    }

    @Throws(NotFoundException::class)
    override fun getById(projectId: UUID): Project = projectRepository.findById(projectId)
            .orElseThrow { NotFoundException("Project with id=[$projectId] not found") }

    @Throws(NotFoundException::class)
    override fun getByCodeOTP(codeOTP: Int): Project = projectRepository.findByCodeOTP(codeOTP)
            .orElseThrow { NotFoundException("Project with OTP=[$codeOTP] not found") }

    @Throws(Exception::class)
    override fun getAll(pageable: Pageable): Page<Project> = projectRepository.findAll(pageable)

    @Throws(NotFoundException::class)
    override fun getByName(projectName: String): Project = projectRepository.findByName(projectName)
        .orElseThrow { NotFoundException("Project with name=[$projectName] not found") }

    @Throws(Exception::class)
    override fun getByTeam(
        teamName: String,
        pageable: Pageable
    ): Page<Project> = projectRepository.findByTeam(teamName, pageable)

    @Throws(Exception::class)
    override fun getByStatus(
        status: ProcessStatus,
        pageable: Pageable
    ): Page<Project> = projectRepository.findByStatus(status, pageable)

    @Throws(Exception::class)
    override fun getByCLient(
        client: String,
        pageable: Pageable
    ): Page<Project> = projectRepository.findByClient(client, pageable)

    @Throws(IllegalArgumentException::class)
    override fun getByProgress(progress: Int, pageable: Pageable): Page<Project> {
        if (progress !in 0..100) throw IllegalArgumentException("Progress [$progress] must be between 0 and 100")
        return projectRepository.findByProgress(progress, pageable)
    }

    @Throws(IllegalArgumentException::class)
    override fun getByProgressRange(progressFrom: Int, progressTo: Int, pageable: Pageable): Page<Project> {
        if (progressFrom > progressTo) throw IllegalArgumentException("Progress from [$progressFrom] must be less than or equal to progress to [$progressTo]")
        if (progressFrom < 0 || progressTo > 100) throw IllegalArgumentException("Progress from [$progressFrom] and progress to [$progressTo] must be between 0 and 100")
        return projectRepository.findByProgressBetween(progressFrom, progressTo, pageable)
    }

    @Throws(NotFoundException::class)
    override fun getStakeHolders(
        projectId: UUID,
        pageable: Pageable
    ): Page<Project> {
        val project: Project = getById(projectId)
        return projectRepository.findAllStakeholders(project.id!!, pageable)
    }

    @Throws(NotFoundException::class)
    override fun getStakeHoldersV2(
        projectId: UUID
    ): Set<Stakeholder> = getById(projectId).stakeholders ?: emptySet()

    @Throws(NotFoundException::class)
    override fun createTasks(
        projectId: UUID,
        request: Array<CreateTaskRequest>
    ): Project? {
        val project: Project = getById(projectId)

        val tasks = taskService.create(request)?.filterNotNull()?.toTypedArray() ?: return null

        tasks.forEach { project.addTask(it) }

        return projectRepository.save(project)
    }
}