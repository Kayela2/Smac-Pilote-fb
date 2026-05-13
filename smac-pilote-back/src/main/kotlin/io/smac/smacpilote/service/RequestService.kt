/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import io.smac.smacpilote.entity.app.RequestLog
import jakarta.servlet.http.HttpServletRequest
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import java.util.*

interface RequestService {

    /**
     * headers = [
     * "Host",
     * "User",
     * "Accept",
     * "Accept-Language",
     * "Accept-Encoding",
     * "Referer",
     * "Authorization",
     * "Origin",
     * "Connection",
     * "Sec-Fetch-Dest",
     * "Sec-Fetch-Mode",
     * "Sec-Fetch-Site",
     * "Priority"
     * ]
     * @param request
     * @return
     */
    @Throws(Exception::class)
    fun create(request: HttpServletRequest): RequestLog?

    /**
     * @param requestLog
     * @return
     */
    @Throws(Exception::class)
    fun delete(requestLog: RequestLog): String

    /**
     * @return
     */
    @Throws(Exception::class)
    fun getAll(pageable: Pageable?): Page<RequestLog>

    /**
     * @param id
     * @return
     */
    @Throws(Exception::class)
    fun getByID(id: UUID): Optional<RequestLog>

}
