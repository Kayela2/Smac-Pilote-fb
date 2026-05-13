package io.smac.smacpilote.service.impl

import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.StakeholderPole
import io.smac.smacpilote.entity.app.request.CreateStakeholderRequest
import io.smac.smacpilote.entity.app.request.UpdateStakeholderRequest
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.repository.StakeholderRepository
import io.smac.smacpilote.service.StakeholderService
import io.smac.smacpilote.utils.Utilities
import io.smac.smacpilote.utils.Utilities.Companion.verifyCreate
import io.smac.smacpilote.utils.Utilities.Companion.verifyUpdate
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import java.util.*

@Service
class StakeholderServiceImpl(
    private val stakeholderRepository: StakeholderRepository
) : StakeholderService {

    @Throws(AlreadyExistException::class)
    override fun create(request: CreateStakeholderRequest): Stakeholder? {
        if (!verifyCreate(request)) return null

        try {
            if(request.numSAP == getByNumSAP(request.numSAP).numSAP)
                throw AlreadyExistException("Stakeholder with given SAP number ${request.numSAP} already exist")
        } catch (e: NotFoundException) {
            Utilities.logException(e)
        }

        try {
            if(request.mail == getByMail(request.mail!!).mail)
                throw AlreadyExistException("Stakeholder with given mail ${request.mail} already exist")
        } catch (e: NotFoundException) {
            Utilities.logException(e)
        }

        try {
            if(request.phone == getByPhone(request.phone!!).phone)
                throw AlreadyExistException("Stakeholder with given phone ${request.phone} already exist")
        } catch (e: NotFoundException) {
            Utilities.logException(e)
        }

        /*
                request.numSAP?.let { getByNumSAP(it) }?.let {
                    if (it.isPresent) throw AlreadyExistException("Stakeholder with given SAP number ${it.get().numSAP} already exist")
                }
                request.mail?.let { getByMail(it) }?.let {
                    if (it.isPresent) throw AlreadyExistException("Stakeholder with given mail ${it.get().mail} already exist")
                }
                request.phone?.let { getByPhone(it) }?.let {
                    if (it.isPresent) throw AlreadyExistException("Stakeholder with given phone ${it.get().phone} already exist")
                }
        */

        val stakeholder = Stakeholder(
            typePole = request.typePole!!,
            numSAP = request.numSAP,
            fullName = request.fullName!!,
            mail = request.mail,
            phone = request.phone
        )
        stakeholder.address = request.address

        return stakeholderRepository.save(stakeholder)
    }

    @Throws(AlreadyExistException::class)
    override fun create(request: Array<CreateStakeholderRequest>): Array<Stakeholder?>? {
        if (!verifyCreate(request)) return null
        return request.map { create(it) }.toTypedArray()
    }

    @Throws(AlreadyExistException::class, NotFoundException::class)
    override fun update(stakeholderId: UUID, request: UpdateStakeholderRequest): Stakeholder? {
        if (!verifyUpdate(request)) return null

        val stakeholder: Stakeholder = getById(stakeholderId)

        if (request.mail != null) {
            getByMail(request.mail).let {
                if (it.id != stakeholderId)
                    throw AlreadyExistException("Stakeholder with given mail ${it.mail} already exist")
            }
            if (request.mail != stakeholder.mail)
                stakeholder.mail = request.mail
        }

        if (request.phone != null) {
            getByMail(request.phone).let {
                if (it.id != stakeholderId)
                    throw AlreadyExistException("Stakeholder with given phone ${it.phone} already exist")
            }
            if (request.phone != stakeholder.phone)
                stakeholder.phone = request.phone
        }
        if (request.address != null && request.address != stakeholder.address) stakeholder.address = request.address
        if (request.fullName != null && request.fullName != stakeholder.fullName) stakeholder.fullName = request.fullName
        if (request.typePole != null && request.typePole != stakeholder.typePole) stakeholder.typePole = request.typePole

        return stakeholderRepository.save(stakeholder)
    }

    @Throws(NotFoundException::class)
    override fun delete(stakeholderId: UUID): String {
        val id: UUID = getById(stakeholderId).id ?: throw NotFoundException("Stakeholder with id=[$stakeholderId] not found")

        stakeholderRepository.deleteById(id)
        return "Stakeholder id=[$stakeholderId] deleted"
    }

    @Throws(NotFoundException::class)
    override fun getById(stakeholderId: UUID): Stakeholder {
        return stakeholderRepository.findById(stakeholderId).orElseThrow { NotFoundException("Stakeholder with id=[$stakeholderId] not found") }
    }

    @Throws(NotFoundException::class)
    override fun getByNumSAP(numSAP: Int): Stakeholder {
        return stakeholderRepository.findByNumSAP(numSAP).orElseThrow { NotFoundException("Stakeholder with SAP=[$numSAP] not found") }
    }

    @Throws(Exception::class)
    override fun getAll(pageable: Pageable): Page<Stakeholder> {
        return stakeholderRepository.findAll(pageable)
    }

    @Throws(NotFoundException::class)
    override fun getByMail(mail: String): Stakeholder {
        return stakeholderRepository.findByMail(mail).orElseThrow { NotFoundException("Stakeholder with mail=[$mail] not found") }
    }

    @Throws(NotFoundException::class)
    override fun getByPhone(phone: String): Stakeholder {
        return stakeholderRepository.findByPhone(phone).orElseThrow { NotFoundException("Stakeholder with phone=[$phone] not found") }
    }

    @Throws(Exception::class)
    override fun getByFullName(fullName: String, pageable: Pageable): Page<Stakeholder> {
        return stakeholderRepository.findByFullName(fullName, pageable)
    }

    @Throws(Exception::class)
    override fun getByTypePole(typePole: StakeholderPole, pageable: Pageable): Page<Stakeholder> {
        return stakeholderRepository.findByTypePole(typePole, pageable)
    }

    @Throws(Exception::class)
    override fun getByAddress(address: String, pageable: Pageable): Page<Stakeholder> {
        return stakeholderRepository.findByAddress(address, pageable)
    }

}