/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.jsonwebtoken.Claims
import io.jsonwebtoken.Jwts
import io.jsonwebtoken.io.Decoders
import io.jsonwebtoken.security.Keys
import io.smac.smacpilote.service.JwtService
import org.springframework.beans.factory.annotation.Value
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.stereotype.Service
import java.time.Instant
import java.util.*
import java.util.function.Function
import javax.crypto.SecretKey

@Service
class JwtServiceImpl : JwtService {

    @Value($$"${application.security.jwt.secret-key}")
    private val secretKey: String? = null

    @Value($$"${application.security.jwt.expiration}")
    private val jwtExpiration: Long = 0

    @Value($$"${application.security.jwt.refresh-token.expiration}")
    private val refreshExpiration: Long = 0

    override fun extractUsername(token: String): String {
        return extractClaim<String>(token, { claims -> claims.subject })
    }

    override fun generateToken(userDetails: UserDetails): String {
        return generateToken(HashMap<String, Any>(), userDetails, jwtExpiration)
    }

    override fun generateRefreshToken(userDetails: UserDetails): String {
        return generateToken(HashMap<String, Any>(), userDetails, refreshExpiration)
    }

    override fun generateToken(
        extraClaims: MutableMap<String, Any>,
        userDetails: UserDetails,
        expirationDateTime: Long
    ): String {
        return Jwts.builder()
            .claims(extraClaims)
            .subject(userDetails.username)
            .issuedAt(Date.from(Instant.now()))
            .expiration(Date.from(Instant.now().plusMillis(expirationDateTime)))
            .signWith(getSignInKey())
            .compact()
    }

    override fun isTokenValid(token: String, userDetails: UserDetails): Boolean {
        val userName = extractUsername(token)
        return userName == userDetails.username && !isTokenExpired(token)
    }

    override fun isTokenExpired(token: String): Boolean {
        return extractExpiration(token).before(Date())
    }

    override fun extractExpiration(token: String): Date {
        return extractClaim<Date>(token, { claims -> claims.expiration })
    }

    private fun <T> extractClaim(token: String, claimsResolver: Function<Claims, T>): T {
        val claims: Claims = extractAllClaims(token)
        return claimsResolver.apply(claims)
    }

    private fun extractAllClaims(token: String): Claims {
        return Jwts.parser()
            .verifyWith(getSignInKey())
            .build()
            .parseSignedClaims(token)
            .getPayload()
    }

    private fun getSignInKey(): SecretKey {
        val keyBytes: ByteArray = Decoders.BASE64.decode(secretKey)
        return Keys.hmacShaKeyFor(keyBytes)
    }
}