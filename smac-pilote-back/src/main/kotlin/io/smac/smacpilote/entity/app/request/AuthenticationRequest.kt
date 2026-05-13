/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.request

import java.io.Serializable

@JvmRecord
data class AuthenticationRequest(val login: Int?, val password: String?) : Serializable
