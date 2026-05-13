/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.smac.smacpilote.entity.app.enums.authorities.Role.ADMIN
import io.smac.smacpilote.entity.app.enums.authorities.Role.USER
import io.smac.smacpilote.entity.app.request.AuthenticationRequest
import io.smac.smacpilote.entity.app.request.RegisterRequest
import io.smac.smacpilote.entity.app.response.AuthenticationResponse
import io.smac.smacpilote.entity.metier.Person
import io.smac.smacpilote.entity.metier.User
import io.smac.smacpilote.repository.UserRepository
import io.smac.smacpilote.service.AuthenticationService
import io.smac.smacpilote.service.JwtService
import io.smac.smacpilote.utils.Utilities.Companion.convertUserToUserProfile
import io.smac.smacpilote.utils.Utilities.Companion.verifyCreate
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service

@Service
class AuthenticationServiceImpl(
    private val authRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtService: JwtService,
    private val authenticationManager: AuthenticationManager
) : AuthenticationService {

    @Throws(Exception::class)
    override fun register(request: RegisterRequest): AuthenticationResponse? {

        if (!verifyCreate(request))
            return null

        val auth: User = when (request.role) {
            USER -> Person(
                firstName = request.firstName,
                lastName = request.lastName
            )

            ADMIN -> Person(
                firstName = request.firstName,
                lastName = request.lastName
            )

            else -> throw IllegalStateException("Invalid role: " + request.role)
        }

        auth.matricule = request.matricule
        auth.passwordH = passwordEncoder.encode(request.password)
        auth.role = request.role

        println("Auth: $auth")

        val authTemp: Person = authRepository.save(auth) as Person
        val token = jwtService.generateToken(authTemp)
        val refreshToken = jwtService.generateRefreshToken(authTemp)
        return AuthenticationResponse(token, refreshToken, convertUserToUserProfile(authTemp))
    }

    @Throws(Exception::class)
    override fun authenticate(request: AuthenticationRequest): AuthenticationResponse? {
        println("authentication : ${request.login} -> ${request.password}")
        authenticationManager.authenticate(
            UsernamePasswordAuthenticationToken(
                request.login,
                request.password
            )
        )

        val auth: Person? = authRepository.findByMatricule(request.login).orElseThrow() as? Person
        val token = auth?.let { jwtService.generateToken(it) }
        val refreshToken = auth?.let { jwtService.generateRefreshToken(it) }

        return if (auth != null) AuthenticationResponse(token, refreshToken, convertUserToUserProfile(auth)) else null
    }

    @Throws(Exception::class)
    override fun checkTokenValidity(token: String): Boolean {
        return !jwtService.isTokenExpired(token)
    }

    @Throws(Exception::class)
    override fun register(request: Array<RegisterRequest>): Array<AuthenticationResponse?>? {
        if (!verifyCreate(request)) return null
        return request.map { register(it) }.toTypedArray()
    }

}