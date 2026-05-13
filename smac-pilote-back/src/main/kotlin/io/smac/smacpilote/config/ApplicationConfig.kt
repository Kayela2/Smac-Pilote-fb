/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.config

import io.smac.smacpilote.repository.UserRepository
import io.smac.smacpilote.utils.IpUtils
import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.access.hierarchicalroles.RoleHierarchy
import org.springframework.security.access.hierarchicalroles.RoleHierarchyImpl
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.AuthenticationProvider
import org.springframework.security.authentication.dao.DaoAuthenticationProvider
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.CorsConfigurationSource
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import java.net.UnknownHostException

@Configuration
class ApplicationConfig(private val userRepository: UserRepository) {

    @Value($$"${application.cors.origin.allowed}")
    private val allowedOrigins: String? = null

    @Value($$"${application.cors.origin.front-end-port}")
    private val frontEndPorts: String? = null

    @Value($$"${server.port}")
    private val serverPort: Long? = null

    @Bean
    fun userDetailsService(): UserDetailsService {
        return UserDetailsService { username: String ->
            userRepository.findByMatricule(username.toInt()).orElseThrow { UsernameNotFoundException("User not found") }
        }
    }

    @Bean
    fun authenticationProvider(): AuthenticationProvider {
        val authenticationProvider = DaoAuthenticationProvider(userDetailsService())
        authenticationProvider.setPasswordEncoder(passwordEncoder())
        return authenticationProvider
    }

    @Bean
    @Throws(Exception::class)
    fun authenticationManager(authenticationConfiguration: AuthenticationConfiguration): AuthenticationManager? {
        return authenticationConfiguration.authenticationManager
    }

    @Bean
    fun passwordEncoder(): PasswordEncoder {
        return BCryptPasswordEncoder()
    }

    @Bean
    fun corsConfigurationSource(): CorsConfigurationSource {

        val ports = frontEndPorts?.split(',')?.map { it.toInt() }?.toMutableSet()
        ports?.add(serverPort!!.toInt())

        val allowedOrigins = mutableListOf<String>()

        this.allowedOrigins?.split(",")
            ?.map { it.trim() }
            ?.filter { it.isNotEmpty() }
            ?.let { allowedOrigins.addAll(it) }

        try {
            val serverIp = IpUtils.getServerIp()

            val ipPart = serverIp.split(".")
            if (ipPart.size == 4) {
                val networkPrefix = "${ipPart[0]}.${ipPart[1]}.${ipPart[2]}"
                for (i in 5..250) {
                    allowedOrigins.addAll(
                        ports!!.map { "http://$networkPrefix.$i:$it" }.toList()
                    )
                }
            }
            allowedOrigins.addAll(
                ports!!.map { "http://$serverIp:$it" }
            )
        } catch (e: UnknownHostException) {
            e.printStackTrace()
        }
        val configuration = CorsConfiguration()
        // configuration.allowedOrigins = allowedOrigins
        // En développement : autoriser tous les réseaux privés
        configuration.allowedOriginPatterns = listOf(
            "http://localhost:*",
            "http://127.0.0.1:*",
            "http://192.168.*.*:*", // Réseau privé classe C
            "http://10.*.*.*:*", // Réseau privé classe A
            "http://172.16.*.*:*" // Réseau privé classe B
        )
        configuration.allowedMethods = mutableListOf("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH", "HEAD", "TRACE", "CONNECT")
        configuration.allowedHeaders = mutableListOf("*")
        configuration.allowCredentials = true
        configuration.maxAge = 3600L // Cache la config CORS pendant 1 heure

        val source = UrlBasedCorsConfigurationSource()
        source.registerCorsConfiguration("/**", configuration)
        return source
    }

    @Bean
    fun roleHierarchy(): RoleHierarchy {
        return RoleHierarchyImpl.withDefaultRolePrefix()
            .role("ADMIN_SUDO").implies("ADMIN")
            .role("ADMIN").implies("MANAGER_USERS")
            .role("ADMIN").implies("MANAGER_SECURITY")
            .role("MANAGER_USERS").implies("USER")
            .build()
    }

}
