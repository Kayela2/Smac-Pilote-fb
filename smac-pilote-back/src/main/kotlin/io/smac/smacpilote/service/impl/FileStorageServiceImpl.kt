/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.smac.smacpilote.service.FileStorageService
import io.smac.smacpilote.utils.Utilities.Companion.getExtension
import io.smac.smacpilote.utils.Utilities.Companion.logException
import io.smac.smacpilote.utils.Utilities.Companion.sanitizeFileName
import jakarta.annotation.PostConstruct
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile
import java.io.IOException
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths
import java.nio.file.StandardCopyOption
import java.util.*
import java.util.Locale.getDefault

@Service
class FileStorageServiceImpl : FileStorageService {

    @Value($$"${application.upload.data-dir}")
    private val uploadDir: String? = null

    @Value($$"${application.upload.database-dir}")
    private val databaseDir: String? = null

    @PostConstruct
    fun init() {
        try {
            val uploadPath = Paths.get(uploadDir!!)
            val databasePath = Paths.get(databaseDir!!)

            if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath)

            if (!Files.exists(databasePath)) Files.createDirectories(databasePath)

            // Make directory hidden based on OS
            val os = System.getProperty("os.name").lowercase(getDefault())
            if (os.contains("windows")) {
                // For Windows
                Files.setAttribute(uploadPath, "dos:hidden", true)
                if (Files.exists(databasePath)) Files.setAttribute(databasePath, "dos:hidden", true)
            }
        } catch (e: IOException) {
            throw RuntimeException("Could not create upload directory!", e)
        }
    }

    @Throws(Exception::class)
    override fun storeFile(
        file: MultipartFile,
        userID: UUID,
        mode: String?
    ): String? {
        try {
            file.inputStream.use {
                val fileName =
                    Paths.get(sanitizeFileName(Objects.requireNonNull<String>(file.originalFilename))).fileName.toString()


                // Validate file extension
                val extension: String = getExtension(fileName).lowercase(getDefault())
                if (!isAllowedExtension(extension)) return "File type not accepted :: Provided file type: [" + fileName.substring(
                    fileName.lastIndexOf(".")
                ) + "] :: Accepted file type: [.jpg][.jpeg][.png][.webp]"

                if (mode == null) return "Mode cannot be null"
                if (!isValidMode(mode)) return "Invalid mode :: Provided mode: [$mode] :: Accepted mode: [pdf, recto, verso]"

                // Create the user-specific directory path
                val userDirectory: Path = Paths.get(uploadDir!!).resolve(userID.toString())

                // Create directories if they don't exist
                Files.createDirectories(userDirectory)

                val fileNameTemp = "$userID-$mode-$fileName-${Files.list(userDirectory).filter(Files::isRegularFile).count() + 1}.$extension"

                val filePath = userDirectory.resolve(fileNameTemp)
                println("[FileStorageService::storeFile]::filePath -> $filePath")


                // Copy file with replace existing options
                Files.copy(it, filePath, StandardCopyOption.REPLACE_EXISTING)

                return filePath.toString()

            }
        } catch (e: Exception) {
            println("Could not store file " + file.originalFilename)
            logException(e)
            return "Could not store file " + file.originalFilename
        }
    }

    @Throws(Exception::class)
    override fun storeFile(files: MutableList<MultipartFile>, userID: UUID, mode: String): String? {
        val returning = mutableListOf<String?>()
        files.forEach { returning.add(storeFile(it, userID, mode)) }
        return returning.joinToString(" | ")
    }

    private fun isAllowedExtension(extension: String): Boolean {
        val allowedExtensions = mutableSetOf("jpg", "jpeg", "png", "webp")
        return allowedExtensions.contains(extension.lowercase(getDefault()))
    }

    private fun isValidMode(mode: String?): Boolean {
        // Add your valid modes here
        val validModes = mutableSetOf("pdf", "recto", "verso")
        return mode != null && validModes.contains(mode.lowercase(getDefault()))
    }

}
