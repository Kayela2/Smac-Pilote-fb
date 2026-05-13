/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.StakeholderPole
import io.smac.smacpilote.entity.app.request.CreateStakeholderRequest
import io.smac.smacpilote.entity.app.request.UpdateStakeholderRequest
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.exception.NotFoundException
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import java.util.*

interface StakeholderService {

    /**
     * @param request new stakeholder data
     * @return created stakeholder
     */
    @Throws(AlreadyExistException::class)
    fun create(request: CreateStakeholderRequest): Stakeholder?

    /**
     * @param request new stakeholder's data
     * @return created stakeholders
     */
    @Throws(AlreadyExistException::class)
    fun create(request: Array<CreateStakeholderRequest>): Array<Stakeholder?>?

    /**
     * @param stakeholderId stakeholderId of the stakeholder to update data
     * @param request new stakeholder's data
     * @return updated stakeholder
     */
    @Throws(AlreadyExistException::class, NotFoundException::class)
    fun update(stakeholderId: UUID, request: UpdateStakeholderRequest): Stakeholder?

    /**
     * @param stakeholderId id of the stakeholder to delete
     * @return deletion status
     */
    @Throws(NotFoundException::class)
    fun delete(stakeholderId: UUID): String

    /**
     * @param stakeholderId id of the stakeholder to be retrieved
     * @return stakeholder with the given id
     */
    @Throws(NotFoundException::class)
    fun getById(stakeholderId: UUID): Stakeholder

    /**
     * @param numSAP of the stakeholder to be retrieved
     * @return stakeholder with the given numSAP
     */
    @Throws(NotFoundException::class)
    fun getByNumSAP(numSAP: Int): Stakeholder

    /**
     * @param pageable
     * @return
     */
    @Throws(Exception::class)
    fun getAll(pageable: Pageable): Page<Stakeholder>

    /**
     * @param mail of the stakeholders to be retrieved
     * @return stakeholders with the given mail
     */
    @Throws(NotFoundException::class)
    fun getByMail(mail: String): Stakeholder

    /**
     * @param phone of the stakeholders to be retrieved
     * @return stakeholder with the given phone
     */
    @Throws(NotFoundException::class)
    fun getByPhone(phone: String): Stakeholder

    /**
     * @param fullName of the stakeholders to be retrieved
     * @param pageable
     * @return list of stakeholders with the given fullName
     */
    @Throws(Exception::class)
    fun getByFullName(fullName: String, pageable: Pageable): Page<Stakeholder>

    /**
     * @param typePole     of the stakeholders to be retrieved
     * @param pageable
     * @return list of stakeholders with the given typePole
     */
    @Throws(Exception::class)
    fun getByTypePole(typePole: StakeholderPole, pageable: Pageable): Page<Stakeholder>

    /**
     * @param address of the stakeholders to be retrieved
     * @param pageable
     * @return stakeholder with the given address
     */
    @Throws(Exception::class)
    fun getByAddress(address: String, pageable: Pageable): Page<Stakeholder>

}
