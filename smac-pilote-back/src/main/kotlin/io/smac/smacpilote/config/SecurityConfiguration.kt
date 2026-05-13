/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.config

import io.smac.smacpilote.entity.app.enums.authorities.Permission
import io.smac.smacpilote.entity.app.enums.authorities.Permission.ADMIN_DELETE
import io.smac.smacpilote.entity.app.enums.authorities.Role.USER
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.http.HttpMethod
import org.springframework.security.authentication.AuthenticationProvider
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity
import org.springframework.security.config.annotation.web.configurers.CorsConfigurer
import org.springframework.security.config.annotation.web.configurers.CsrfConfigurer
import org.springframework.security.config.annotation.web.configurers.SessionManagementConfigurer
import org.springframework.security.config.http.SessionCreationPolicy
import org.springframework.security.web.SecurityFilterChain
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter
import org.springframework.web.cors.CorsConfigurationSource

@Configuration
@EnableWebSecurity
class SecurityConfiguration(
    private val jwtAuthFilter: JwtAuthenticationFilter,
    private val authenticationProvider: AuthenticationProvider,
    private val corsConfigurationSource: CorsConfigurationSource
) {

    @Bean
    @Throws(Exception::class)
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        http.csrf { obj: CsrfConfigurer<HttpSecurity> -> obj.disable() }
            .authorizeHttpRequests { auth ->
                auth.requestMatchers("$AUTH_BASE_API**").permitAll()
                    .requestMatchers("$META_BASE_API**").permitAll()
                    .requestMatchers("/", "/actuator/**", "/ws/**").permitAll()
                    .requestMatchers("/static/**", "/logos/**", "/images/**", "/assets/**","/jsons/**").permitAll()
                    .requestMatchers("/**.html", "/**.js", "/**.css", "/**.ico", "/**.png", "/**.jpg", "/**.jpeg", "/**.json").permitAll()
                    .requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html", "/webjars/**", "/h2-console/**").permitAll()
                    .requestMatchers("/swagger-resources/**", "/swagger-ui.html", "/swagger-ui/**").permitAll()

                    .requestMatchers("$DEMO_BASE_API**").permitAll()

                    .requestMatchers("$USER_BASE_API**").hasRole(USER.name)
                    .requestMatchers(HttpMethod.GET, USER_BASE_API + "get/all", USER_BASE_API + "get/id/**").hasAuthority(Permission.ADMIN_READ.name)
                    .requestMatchers(HttpMethod.DELETE, USER_BASE_API + "delete/**").hasAuthority(ADMIN_DELETE.name)

                    .requestMatchers("$PROJECT_BASE_API**").hasRole(USER.name)

                    .anyRequest().authenticated()
            }
            .cors { cors: CorsConfigurer<HttpSecurity> ->
                cors.configurationSource(corsConfigurationSource)
            }
            .sessionManagement { session: SessionManagementConfigurer<HttpSecurity> ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            }
            .authenticationProvider(authenticationProvider)
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter::class.java)

        return http.build()
    }

    companion object {
        private const val AUTH_BASE_API = "/api/v1/auth/"
        private const val USER_BASE_API = "/api/v1/user/"
        private const val PROJECT_BASE_API = "/api/v1/project/"
        private const val DEMO_BASE_API = "/api/v1/demo/"
        private const val META_BASE_API = "/api/v1/meta-data/"
    }

}
