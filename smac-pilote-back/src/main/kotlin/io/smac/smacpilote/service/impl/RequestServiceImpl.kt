/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.smac.smacpilote.entity.app.RequestLog
import io.smac.smacpilote.repository.RequestRepository
import io.smac.smacpilote.service.RequestService
import io.smac.smacpilote.utils.IpUtils
import jakarta.servlet.http.HttpServletRequest
import org.springframework.data.domain.Page
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Pageable
import org.springframework.data.domain.Sort
import org.springframework.stereotype.Service
import java.util.*

@Service
class RequestServiceImpl(private val requestRepository: RequestRepository) : RequestService {

    @Throws(Exception::class)
    override fun create(request: HttpServletRequest): RequestLog {
        val requestLog = RequestLog(
            host = request.getHeader("Host"),
            user = request.getHeader("User"),
            client = IpUtils.getClientIp(request),
            endPoint = request.requestURI,
            method = request.method,
            accept = request.getHeader("Accept"),
            acceptLanguage = request.getHeader("Accept-Language"),
            acceptEncoding = request.getHeader("Accept-Encoding"),
            referer = request.getHeader("Referer"),
            authorization = request.getHeader("Authorization").split(" ".toRegex()).dropLastWhile { it.isEmpty() }.toTypedArray()[0],
            authorizationType = request.authType,
            origin = request.getHeader("Origin"),
            connection = request.getHeader("Connection"),
            secFetchDest = request.getHeader("Sec-Fetch-Dest"),
            secFetchMode = request.getHeader("Sec-Fetch-Mode"),
            secFetchSite = request.getHeader("Sec-Fetch-Site"),
            priority = request.getHeader("Priority")
        )

        // List<Map.Entry<String, String>> headerValues = Arrays.stream(headers).filter(h -> request.getHeader(h)!=null).map(h -> Map.entry(h, request.getHeader(h))).collect(Collectors.toList());
        return requestRepository.save(requestLog)
    }

    @Throws(Exception::class)
    override fun delete(requestLog: RequestLog): String {
        return ""
    }

    @Throws(Exception::class)
    override fun getAll(pageable: Pageable?): Page<RequestLog> {
        val pageableF = pageable ?: PageRequest.of(0, 99, Sort.by("createdAt").descending())
//        if (pageable == null) pageable = PageRequest.of(0, 99, Sort.by("createdAt").descending())
        return requestRepository.findAll(pageableF)
    }

    @Throws(Exception::class)
    override fun getByID(id: UUID): Optional<RequestLog> {
        return Optional.empty<RequestLog>()
    }
}
