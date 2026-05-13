/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.utils

import io.smac.smacpilote.entity.app.enums.DocumentExtension
import io.smac.smacpilote.entity.app.enums.ImageExtension
import io.smac.smacpilote.entity.app.model.UserProfile
import io.smac.smacpilote.entity.app.request.*
import io.smac.smacpilote.entity.app.response.ErrorResponse
import io.smac.smacpilote.entity.app.response.Response
import io.smac.smacpilote.entity.metier.Person
import io.smac.smacpilote.entity.metier.User
import org.jetbrains.annotations.NotNull
import org.slf4j.LoggerFactory
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity

class Utilities {


    companion object {

        private val logger = LoggerFactory.getLogger(this::class.java)

        fun logMessage(message: String?) {
            logger.info("[Utilities::logMessage] -> $message")
        }

        fun logException(e: Exception) {
            logger.error("Exception Cause -> ${e.cause.toString()}")
            logger.error("Exception Message -> ${e.message}")
            e.stackTrace.forEach { element ->
                logger.error("Exception Message -> $element")
            }
        }

        fun logObject(data: Any?) {
            logger.info("[Utilities::logObject] -> $data")
        }

        fun verifyCreate(data: RegisterRequest): Boolean {
            return data.matricule != 0 && data.lastName != null && data.password != null && data.role != null
        }

        fun verifyCreate(data: Array<RegisterRequest>): Boolean {
            return data.map { verifyCreate(it) }.all { it }
        }

        fun verifyCreate(data: CreateProjectRequest): Boolean {
            return data.codeOTP != 0 && data.name != null && data.team != null && data.client != null && data.address != null && data.progress != null && data.status != null
        }

        fun verifyCreate(data: Array<CreateProjectRequest>): Boolean {
            return data.map { verifyCreate(it) }.all { it }
        }

        fun verifyCreate(data: CreateTaskRequest): Boolean {
            return data.site != null && data.anomalyRef != null && data.correctiveAction != null && data.responsible != null && data.startDate != null && data.dueDate != null && data.status != null
        }

        fun verifyCreate(data: Array<CreateTaskRequest>): Boolean {
            return data.map { verifyCreate(it) }.all { it }
        }

        fun verifyCreate(data: CreateStakeholderRequest): Boolean {
            return data.typePole != null && data.numSAP != null && data.fullName != null && data.mail != null && data.phone != null && data.address != null
        }

        fun verifyCreate(data: Array<CreateStakeholderRequest>): Boolean {
            return data.map { verifyCreate(it) }.all { it }
        }

        fun verifyUpdate(data: UpdatePasswordRequest): Boolean {
            return data.oldPassword != null && data.newPassword != null
        }

        fun verifyUpdate(data: UpdateProjectRequest): Boolean {
            return data.status != null && data.progress != null
        }

        fun verifyUpdate(data: UpdateTaskRequest): Boolean {
            return data.status != null && data.correctiveAction != null
        }

        fun verifyUpdate(data: UpdateStakeholderRequest): Boolean {
            return data.typePole != null && data.fullName != null && data.address != null
        }

        /**
         * @param fileName file's name to sanitize
         * @return sanitized file's name
         */
        fun sanitizeFileName(fileName: String): String {
            // Supprimer tous les caractères non alphanumériques sauf les points et les tirets
            var cleanFileName = fileName.replace("[^a-zA-Z0-9.-]".toRegex(), "_")

            // Supprimer les multiples points qui pourraient être utilisés pour cacher l'extension
            cleanFileName = cleanFileName.replace("\\.+".toRegex(), ".")

            // S'assurer que le nom ne commence pas par un point
            if (cleanFileName.startsWith(".")) {
                cleanFileName = "file$cleanFileName"
            }
            if (cleanFileName.length > 255) {
                cleanFileName = cleanFileName.substring(0, 255)
            }
            return cleanFileName
        }

        /**
         * @param fileName file's name to get extension
         * @return file's extension
         */
        @Synchronized
        fun getExtension(fileName: String): String {
            val lastDot = fileName.lastIndexOf('.')
            return if (lastDot > -1) fileName.substring(lastDot + 1) else ""
        }

        fun isNotAllowedExtension(extension: ImageExtension): Boolean {
            return !ImageExtension.entries.contains(extension)
        }

        fun isNotAllowedExtension(extension: DocumentExtension): Boolean {
            return !DocumentExtension.entries.contains(extension)
        }

        fun convertUserToUserProfile(user: User): UserProfile {
            val person = user as? Person
            return UserProfile(
                matricule = user.matricule,
                lastName = person?.lastName,
                firstName = person?.firstName,
                role = user.role
            )
        }

        fun extractTokenFromHeaderAuthorizationParam(authHeader: String?): String {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                return authHeader.substring(7)
            }
            throw IllegalArgumentException("Invalid authorization header")
        }

        @NotNull
        fun ErrorResponseEntity(e: Exception, status: HttpStatus): ResponseEntity<Response> {
            logException(e)
            return ResponseEntity.status(status).body(
                ErrorResponse(data = e, message = "Message -> ${e.message} \nCause -> ${e.cause}")
            )
        }
    }
}