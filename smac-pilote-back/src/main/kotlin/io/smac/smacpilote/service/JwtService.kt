/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import org.springframework.security.core.userdetails.UserDetails
import java.util.*

interface JwtService {

    fun extractUsername(token: String): String

    fun generateToken(userDetails: UserDetails): String

    fun generateRefreshToken(userDetails: UserDetails): String

    fun generateToken(extraClaims: MutableMap<String, Any>, userDetails: UserDetails, expirationDateTime: Long): String

    fun isTokenValid(token: String, userDetails: UserDetails): Boolean

    fun isTokenExpired(token: String): Boolean

    fun extractExpiration(token: String): Date

}
