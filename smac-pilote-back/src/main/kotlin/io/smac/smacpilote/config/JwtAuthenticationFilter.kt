/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.config

import io.jsonwebtoken.JwtException
import io.smac.smacpilote.controller.MetaDataController
import io.smac.smacpilote.service.JwtService
import io.smac.smacpilote.utils.Utilities.Companion.extractTokenFromHeaderAuthorizationParam
import io.smac.smacpilote.utils.Utilities.Companion.logException
import jakarta.servlet.FilterChain
import jakarta.servlet.ServletException
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.jetbrains.annotations.NotNull
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource
import org.springframework.stereotype.Component
import org.springframework.web.filter.OncePerRequestFilter
import java.io.IOException

@Component
class JwtAuthenticationFilter(
    private val jwtService: JwtService,
    private val userDetailsService: UserDetailsService,
    private val metaDataController: MetaDataController
) : OncePerRequestFilter() {

    @Throws(ServletException::class, IOException::class, JwtException::class)
    override fun doFilterInternal(
        @NotNull request: HttpServletRequest,
        @NotNull response: HttpServletResponse,
        @NotNull filterChain: FilterChain
    ) {
        val authHeader = request.getHeader("Authorization")
        val userEmail: String?

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response)
            return
        }

        val jwt: String = extractTokenFromHeaderAuthorizationParam(authHeader)
        try {
            userEmail = jwtService.extractUsername(jwt)

            if (SecurityContextHolder.getContext().authentication == null) {
                val userDetails = userDetailsService.loadUserByUsername(userEmail)

                if (jwtService.isTokenValid(jwt, userDetails)) {
                    val authToken = UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.authorities
                    )
                    authToken.details = WebAuthenticationDetailsSource().buildDetails(request)
                    SecurityContextHolder.getContext().authentication = authToken
                }
            }
        } catch (e: JwtException) {
            response.status = HttpServletResponse.SC_FORBIDDEN
            response.contentType = "application/json"
            response.writer.write("{\"status\":403,\"error\":\"Invalid or expired JWT token\",\"message\":\"Invalid or expired JWT token\"}")
            response.writer.flush()
            logException(e)
            return  // stop filter chain
            // throw new JwtException("Invalid JWT Token");
        }
        metaDataController.saveClientHeaders(request)
        filterChain.doFilter(request, response)
    }

}
