/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import io.smac.smacpilote.entity.app.request.AuthenticationRequest
import io.smac.smacpilote.entity.app.request.RegisterRequest
import io.smac.smacpilote.entity.app.response.AuthenticationResponse

interface AuthenticationService {

    @Throws(Exception::class)
    fun register(request: RegisterRequest): AuthenticationResponse?

    @Throws(Exception::class)
    fun authenticate(request: AuthenticationRequest): AuthenticationResponse?

    @Throws(Exception::class)
    fun checkTokenValidity(token: String): Boolean

    @Throws(Exception::class)
    fun register(request: Array<RegisterRequest>): Array<AuthenticationResponse?>?

}
