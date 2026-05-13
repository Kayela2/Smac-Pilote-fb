/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.controller

import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.app.response.SuccessResponse
import io.smac.smacpilote.service.RequestService
import io.smac.smacpilote.utils.IpUtils
import io.smac.smacpilote.utils.Utilities.Companion.ErrorResponseEntity
import io.smac.smacpilote.utils.Utilities.Companion.logException
import jakarta.servlet.http.HttpServletRequest
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping(path = ["/api/v1/meta-data"])
class MetaDataController(private val requestService: RequestService) {

    @GetMapping("get/ip")
    fun getClientIp(request: HttpServletRequest): ResponseEntity<Response> {
        return try {
            val clientIp: String = IpUtils.getClientIp(request)

            ResponseEntity.ok(
                SuccessResponse(clientIp, "Client IP Address: $clientIp")
            )
        } catch (e: Exception) {
            logException(e)
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/server-ip")
    fun getServerIp(): ResponseEntity<Response> {
        return try {
            val serverIp: String = IpUtils.getServerIp()

            ResponseEntity.ok(
                SuccessResponse(serverIp, "Server IP Address: $serverIp")
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @GetMapping("get/headers")
    fun getClientHeaders(request: HttpServletRequest): ResponseEntity<Response> {
        return try {
            val headers = arrayOf(
                "Host",
                "User",
                "Accept",
                "Accept-Language",
                "Accept-Encoding",
                "Referer",
                "Authorization",
                "Origin",
                "Connection",
                "Sec-Fetch-Dest",
                "Sec-Fetch-Mode",
                "Sec-Fetch-Site",
                "Priority"
            )

            val headerValues = headers.mapNotNull { h: String -> request.getHeader(h) }.toList()

            ResponseEntity.ok(
                SuccessResponse(headerValues, "Client IP Address: ${request.authType}")
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    @PostMapping("headers")
    fun saveClientHeaders(request: HttpServletRequest): ResponseEntity<Response> {
        return try {
            val response = requestService.create(request)
            return ResponseEntity.ok(
                SuccessResponse(response, "Client IP Address: ${request.authType}")
            )
        } catch (e: Exception) {
            ErrorResponseEntity(e, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

}
