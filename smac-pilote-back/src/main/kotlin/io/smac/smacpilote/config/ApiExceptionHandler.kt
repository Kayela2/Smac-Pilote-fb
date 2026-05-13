/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.config

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.AuthenticationException
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.web.bind.MethodArgumentNotValidException
import org.springframework.web.bind.annotation.ControllerAdvice
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.context.request.RequestContextHolder
import org.springframework.web.context.request.ServletRequestAttributes
import org.springframework.web.multipart.MaxUploadSizeExceededException
import org.springframework.web.server.ResponseStatusException

//import java.util.Map

@ControllerAdvice
class ApiExceptionHandler {

    private fun isApiRequest(): Boolean {
        try {
            val attributes = RequestContextHolder.getRequestAttributes() as? ServletRequestAttributes ?: return false
            val request = attributes.request
            val requestUri = request.requestURI

            // Only handle exceptions for API endpoints (starting with /api/)
            return requestUri != null && requestUri.startsWith("/api/")
        } catch (e: Exception) {
            println("Could not determine if request is an API request: \n\tCause: ${e.cause} \n\tMessage: ${e.message}")
            return true // Default to handling as API request
        }
    }

    @ExceptionHandler(ResponseStatusException::class)
    fun handleResponseStatus(ex: ResponseStatusException): ResponseEntity<Map<String, Any?>>? {
        if (!isApiRequest()) return null
        println("ResponseStatusException: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(ex.statusCode)
            .body(
                mapOf(
                    "status" to ex.statusCode.value(),
                    "error" to (ex.reason ?: ex.message)
                )
            )
    }

    @ExceptionHandler(MethodArgumentNotValidException::class)
    fun handleValidation(ex: MethodArgumentNotValidException): ResponseEntity<Map<String, Any>>? {
        if (!isApiRequest()) return null
        println("MethodArgumentNotValidException: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(
                mapOf(
                    "status" to 400,
                    "error" to "Validation failed",
                    "details" to ex.bindingResult.fieldErrors.map { f ->
                        mapOf(
                            "field" to f.field,
                            "message" to f.defaultMessage
                        )
                    }.toList()
                )
            )
    }

    @ExceptionHandler(MaxUploadSizeExceededException::class)
    fun handleMaxUploadSizeExceeded(ex: MaxUploadSizeExceededException): ResponseEntity<Map<String, Any>> {
        println("MaxUploadSizeExceededException: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(HttpStatus.PAYLOAD_TOO_LARGE)
            .body(
                mapOf(
                    "message" to "File too large",
                    "details" to "The uploaded file exceeds the allowed size",
                    "status" to 413
                )
            )
    }

    @ExceptionHandler(IllegalArgumentException::class)
    fun handleIllegalArgument(ex: IllegalArgumentException): ResponseEntity<Map<String, Any?>>? {
        if (!isApiRequest()) return null
        println("Invalid argument: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(
                mapOf(
                    "status" to 400,
                    "error" to "Invalid argument",
                    "message" to ex.message
                )
            )
    }

    @ExceptionHandler(UsernameNotFoundException::class)
    fun usernameNotFound(ex: UsernameNotFoundException): ResponseEntity<Map<String, Any?>>? {
        if (!isApiRequest()) return null
        println("UsernameNotFoundException: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(
                mapOf(
                    "status" to 404,
                    "error" to "User not found",
                    "message" to ex.message
                )
            )
    }

    @ExceptionHandler(AuthenticationException::class)
    fun usernameNotFound(ex: AuthenticationException): ResponseEntity<Map<String, Any?>>? {
        if (!isApiRequest()) return null
        println("AuthenticationException: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(
                mapOf(
                    "status" to 401,
                    "error" to "Authentication failed",
                    "message" to ex.message
                )
            )
    }

    @ExceptionHandler(Exception::class)
    fun handleGeneric(ex: Exception): ResponseEntity<Map<String, Any?>>? {
        if (!isApiRequest()) return null
        println("Unexpected error: \n\tCause: ${ex.cause} \n\tMessage: ${ex.message}")
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(
                mapOf(
                    "status" to 500,
                    "error" to "Internal Server Error",
                    "cause" to ex.cause,
                    "message" to ex.message
                )
            )
    }

}
