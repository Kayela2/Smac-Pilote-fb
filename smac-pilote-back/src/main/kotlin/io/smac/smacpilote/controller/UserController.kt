/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.controller

import io.smac.smacpilote.entity.app.request.UpdatePasswordRequest
import io.smac.smacpilote.entity.app.request.UpdateProfileRequest
import io.smac.smacpilote.entity.app.response.ErrorResponse
import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.app.response.SuccessResponse
import io.smac.smacpilote.entity.metier.User
import io.smac.smacpilote.service.UserService
import io.smac.smacpilote.utils.Utilities.Companion.ErrorResponseEntity
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.web.PagedResourcesAssembler
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.util.*

@RestController
@RequestMapping(path = ["/api/v1/user"])
class UserController(private val userService: UserService) {

    @PutMapping("update")
    fun update(@RequestBody request: UpdateProfileRequest): ResponseEntity<Response> {
        return try {
            val user1: User? = userService.update(request)
            if (user1 == null) ResponseEntity.notFound().build<Response>()

            ResponseEntity.ok(SuccessResponse(user1, "User updated!"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PutMapping("update/password")
    fun update(@RequestBody request: UpdatePasswordRequest): ResponseEntity<Response> {
        return try {
            val user1: User? = userService.update(request)
            if (user1 == null) ResponseEntity.notFound().build<Response>()

            ResponseEntity.ok(SuccessResponse(user1, "Password updated!"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @DeleteMapping("delete/{id}")
    fun delete(@PathVariable id: UUID): ResponseEntity<Response> {
        return try {
            val response: String = userService.delete(id)
            if (response == "User id=[$id] deleted") ResponseEntity.ok(SuccessResponse(response, response))
            else ResponseEntity.notFound().build()
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PutMapping("lock/{id}")
    fun lockAccount(@PathVariable id: UUID): ResponseEntity<Response> {
        return try {
            val response: String = userService.lockAccount(id)
            if (response == "User locked") ResponseEntity.ok(
                SuccessResponse(
                    response,
                    response
                )
            )
            else ResponseEntity.notFound().build()
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/all")
    fun getAllUsers(pageable: Pageable, assembler: PagedResourcesAssembler<User>): ResponseEntity<Response> {
        return try {
            val users: Page<User> = userService.getAll(pageable)
            if (users.isEmpty)
                ResponseEntity.noContent().build()
            else ResponseEntity.ok(SuccessResponse(assembler.toModel(users), "Users Retrieved Successfully"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/id/{id}")
    fun getUserById(@PathVariable id: UUID): ResponseEntity<Response> {
        return try {
            val user =
                userService.getById(id).orElse(null) ?: ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    ErrorResponse(message = "Not found")
                )
            ResponseEntity.ok(SuccessResponse(user, "User ID [$id]"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/me")
    fun getMe(): ResponseEntity<Response> {
        return try {
            val user =
                userService.getMe()?.orElse(null) ?: ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    ErrorResponse(message = "Not found")
                )
            ResponseEntity.ok(SuccessResponse(user, "My PROFILE User"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/matricule/{matricule}")
    fun getUserByMatricule(@PathVariable matricule: Int): ResponseEntity<Response> {
        return try {
            val use = userService.getByMatricule(matricule).orElse(null) ?: ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ErrorResponse(message = "Not found"))

            ResponseEntity.ok(SuccessResponse(use, "Retrieved user's details"))
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)

        }
    }
}

