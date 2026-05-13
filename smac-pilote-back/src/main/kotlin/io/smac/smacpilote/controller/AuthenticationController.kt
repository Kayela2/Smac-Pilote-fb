/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.controller

import io.smac.smacpilote.entity.app.request.AuthenticationRequest
import io.smac.smacpilote.entity.app.request.RegisterRequest
import io.smac.smacpilote.entity.app.response.AuthenticationResponse
import io.smac.smacpilote.entity.app.response.ErrorResponse
import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.app.response.SuccessResponse
import io.smac.smacpilote.exception.AlreadyExistException
import io.smac.smacpilote.service.AuthenticationService
import io.smac.smacpilote.utils.Utilities.Companion.ErrorResponseEntity
import jakarta.servlet.http.Cookie
import jakarta.servlet.http.HttpServletResponse
import org.springframework.beans.factory.annotation.Value
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.AuthenticationException
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping(path = ["api/v1/auth"])
class AuthenticationController(private val authenticationService: AuthenticationService) {

    @Value($$"${application.security.jwt.expiration}")
    private val expirationToken: Int = 0

    @PostMapping("register")
    fun register(@RequestBody request: RegisterRequest): ResponseEntity<Response> {
        try {
            val response: AuthenticationResponse =
                authenticationService.register(request) ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(
                    ErrorResponse(message = "Invalid entries!")
                )

            return ResponseEntity.ok(
                SuccessResponse(response, "User registered successfully")
            )
        } catch (e: Exception) {
            return ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("authenticate")
    fun authenticate(
        @RequestBody request: AuthenticationRequest,
        response: HttpServletResponse
    ): ResponseEntity<Response> {
        try {
            if (request.login == null || request.password.isNullOrEmpty())
                return ResponseEntity.badRequest().body(
                    ErrorResponse(message = "Invalid login or password")
                )

            val authenticationResponse: AuthenticationResponse =
                authenticationService.authenticate(request) ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(
                        ErrorResponse(message = "Invalid login or password")
                    )

            // Configuration du cookie
            val cookie = Cookie("jwtToken", authenticationResponse.token)
            cookie.isHttpOnly = true                                    // Empêche l'accès via JavaScript
            cookie.secure = true                                        // Pour HTTPS uniquement
            cookie.maxAge = expirationToken                             // Durée de vie en secondes (ici 24h)
            cookie.path = "/"                                           // Accessible sur tout le domaine
            cookie.setAttribute("SameSite", "Strict")    // Protection contre CSRF

            response.addCookie(cookie)

            return ResponseEntity.ok(SuccessResponse(authenticationResponse, "Login successful"))
        } catch (e: AuthenticationException) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                ErrorResponse(message = "Authentication failed! User not found.", data = e)
            )
        } catch (e: Exception) {
            return ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("check-token-validity/{token}")
    fun checkTokenValidity(@PathVariable token: String): ResponseEntity<Response> {
        try {
            val response: Boolean = authenticationService.checkTokenValidity(token)
            println("[AuthenticationController::checkTokenValidity] -> token: $token, Validity: $response")
            return ResponseEntity.ok(SuccessResponse(response, "Token Valid"))
        } catch (e: Exception) {
            return ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("register/mass")
    fun register(@RequestBody request: Array<RegisterRequest>): ResponseEntity<Response> {
        try {
            val response: Array<AuthenticationResponse?> =
                authenticationService.register(request) ?: return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(
                    ErrorResponse(message = "Invalid entries!")
                )

            return ResponseEntity.ok(
                SuccessResponse(response, "Users registered successfully")
            )
        } catch (e: AlreadyExistException) {
            return ErrorResponseEntity(e, HttpStatus.CONFLICT)
        } catch (e: Exception) {
            return ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("logout")
    fun logout(response: HttpServletResponse): ResponseEntity<Response> {
        val cookie = Cookie("jwtToken", null)
        cookie.isHttpOnly = true
        cookie.secure = true
        cookie.maxAge = 0                                               // Expire immédiatement
        cookie.path = "/"

        response.addCookie(cookie)
        return ResponseEntity.ok(
            SuccessResponse(message = "Logged out successful")
        )
    }
}
