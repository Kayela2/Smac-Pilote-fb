/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums.authorities

import io.smac.smacpilote.entity.app.enums.authorities.Permission.*
import org.springframework.security.core.authority.SimpleGrantedAuthority

enum class Role(val permissions: Set<Permission>) {
    ADMIN_SUDO(
        setOf(
            ADMIN_SUDO_READ,
            ADMIN_SUDO_CREATE,
            ADMIN_SUDO_UPDATE,
            ADMIN_SUDO_DELETE,
            ADMIN_SUDO_PATCH,
            ADMIN_SUDO_OPTIONS,
            ADMIN_SUDO_TRACE
        )
    ),
    ADMIN(
        setOf(
            ADMIN_READ, ADMIN_CREATE, ADMIN_UPDATE, ADMIN_DELETE, ADMIN_PATCH, ADMIN_OPTIONS, ADMIN_TRACE
        )
    ),
    MANAGER_USERS(
        setOf(
            MANAGER_USERS_READ, MANAGER_USERS_CREATE, MANAGER_USERS_UPDATE, MANAGER_USERS_DELETE, MANAGER_USERS_PATCH, MANAGER_USERS_OPTIONS, MANAGER_USERS_TRACE
        )
    ),
    MANAGER_SECURITY(
        setOf(
            MANAGER_SECURITY_READ, MANAGER_SECURITY_CREATE, MANAGER_SECURITY_UPDATE, MANAGER_SECURITY_DELETE, MANAGER_SECURITY_PATCH, MANAGER_SECURITY_OPTIONS, MANAGER_SECURITY_TRACE
        )
    ),
    USER(
        setOf(
            USER_READ, USER_CREATE, USER_UPDATE, USER_DELETE, USER_PATCH, USER_OPTIONS, USER_TRACE
        )
    );

    fun getAuthorities(): List<SimpleGrantedAuthority> {
        val authorities =
            this.permissions.map { permission -> SimpleGrantedAuthority(permission.permission) }.toMutableList()
        authorities.add(SimpleGrantedAuthority("ROLE_${this.name}"))

        return authorities
    }
}