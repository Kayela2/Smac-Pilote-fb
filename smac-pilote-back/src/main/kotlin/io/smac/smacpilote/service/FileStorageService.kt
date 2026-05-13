/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import org.springframework.web.multipart.MultipartFile
import java.util.*

interface FileStorageService {

    @Throws(Exception::class)
    fun storeFile(file: MultipartFile, userID: UUID, mode: String?): String?

    /**
     * @param files  list of files to be stored
     * @param userID user's id to store files
     * @param mode   mode of the file to be stored
     * @return list of stored files
     * @throws Exception
     */
    @Throws(Exception::class)
    fun storeFile(files: MutableList<MultipartFile>, userID: UUID, mode: String): String?
    
}
