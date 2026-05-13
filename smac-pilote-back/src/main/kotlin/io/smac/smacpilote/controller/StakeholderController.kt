/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.controller

import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.StakeholderPole
import io.smac.smacpilote.entity.app.request.CreateStakeholderRequest
import io.smac.smacpilote.entity.app.request.UpdateStakeholderRequest
import io.smac.smacpilote.entity.app.response.ErrorResponse
import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.app.response.SuccessResponse
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.service.StakeholderService
import io.smac.smacpilote.utils.Utilities.Companion.ErrorResponseEntity
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.web.PagedResourcesAssembler
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.util.*

@RestController
@RequestMapping(path = ["/api/v1/stake-holder"])
class StakeholderController(
    private val stakeholderService: StakeholderService
) {

    @PostMapping("create")
    fun create(@RequestBody request: CreateStakeholderRequest): ResponseEntity<Response> {
        return try {
            val stakeholder: Stakeholder = stakeholderService.create(request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Stakeholder created successfully", data = stakeholder))
        } catch (e: AlreadyExistException) {
            ErrorResponseEntity(e, HttpStatus.CONFLICT)
        }
    }

    @PostMapping("create/mass")
    fun create(@RequestBody request: Array<CreateStakeholderRequest>): ResponseEntity<Response> {
        return try {
            val stakeholders: Array<Stakeholder?> = stakeholderService.create(request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.status(HttpStatus.CREATED)
                .body(SuccessResponse(message = "Stakeholders created successfully", data = stakeholders))
        } catch (e: AlreadyExistException) {
            ErrorResponseEntity(e, HttpStatus.CONFLICT)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PutMapping("update/{stakeholderId}")
    fun update(
        @PathVariable stakeholderId: UUID,
        @RequestBody request: UpdateStakeholderRequest
    ): ResponseEntity<Response> {
        return try {
            val stakeholder: Stakeholder = stakeholderService.update(stakeholderId, request)
                ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .body(ErrorResponse(message = "Invalid entries!"))
            ResponseEntity.ok(SuccessResponse(message = "Stakeholder updated successfully", data = stakeholder))
        } catch (e: AlreadyExistException) {
            ErrorResponseEntity(e, HttpStatus.CONFLICT)
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @DeleteMapping("delete/{stakeholderId}")
    fun delete(@PathVariable stakeholderId: UUID): ResponseEntity<Response> {
        return try {
            val response = stakeholderService.delete(stakeholderId)
            if (response == "Stakeholder id=[$stakeholderId] deleted") ResponseEntity.ok(SuccessResponse(response, response))
            else ResponseEntity.notFound().build()
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/id/{stakeholderId}")
    fun getById(@PathVariable stakeholderId: UUID): ResponseEntity<Response> {
        return try {
            val stakeholder = stakeholderService.getById(stakeholderId)
            ResponseEntity.ok(SuccessResponse(stakeholder, "Stakeholder ID [$stakeholderId]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/num-sap/{numSAP}")
    fun getByNumSAP(@PathVariable numSAP: Int): ResponseEntity<Response> {
        return try {
            val stakeholder = stakeholderService.getByNumSAP(numSAP)
            ResponseEntity.ok(SuccessResponse(stakeholder, "Stakeholder NumSAP [$numSAP]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/all")
    fun getAll(pageable: Pageable, assembler: PagedResourcesAssembler<Stakeholder>): ResponseEntity<Response> {
        return try {
            val stakeholders: Page<Stakeholder> = stakeholderService.getAll(pageable)
            if (stakeholders.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(stakeholders), "Stakeholders retrieved successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/mail/{mail}")
    fun getByMail(@PathVariable mail: String): ResponseEntity<Response> {
        return try {
            val stakeholder = stakeholderService.getByMail(mail)
            ResponseEntity.ok(SuccessResponse(stakeholder, "Stakeholder mail [$mail]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/phone/{phone}")
    fun getByPhone(@PathVariable phone: String): ResponseEntity<Response> {
        return try {
            val stakeholder = stakeholderService.getByPhone(phone)
            ResponseEntity.ok(SuccessResponse(stakeholder, "Stakeholder phone [$phone]"))
        } catch (e: NotFoundException) {
            ErrorResponseEntity(e, HttpStatus.NOT_FOUND)
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/full-name/{fullName}")
    fun getByFullName(@PathVariable fullName: String, pageable: Pageable, assembler: PagedResourcesAssembler<Stakeholder>): ResponseEntity<Response> {
        return try {
            val stakeholders: Page<Stakeholder> = stakeholderService.getByFullName(fullName, pageable)
            if (stakeholders.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(stakeholders), "Stakeholders with full name [$fullName]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/type-pole/{typePole}")
    fun getByTypePole(@PathVariable typePole: StakeholderPole, pageable: Pageable, assembler: PagedResourcesAssembler<Stakeholder>): ResponseEntity<Response> {
        return try {
            val stakeholders: Page<Stakeholder> = stakeholderService.getByTypePole(typePole, pageable)
            if (stakeholders.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(stakeholders), "Stakeholders with type pole [$typePole]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/address/{address}")
    fun getByAddress(@PathVariable address: String, pageable: Pageable, assembler: PagedResourcesAssembler<Stakeholder>): ResponseEntity<Response> {
        return try {
            val stakeholders: Page<Stakeholder> = stakeholderService.getByAddress(address, pageable)
            if (stakeholders.isEmpty) ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(stakeholders), "Stakeholders with address [$address]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

}
