/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.enums.authorities

enum class Permission(val permission: String) {

    ADMIN_SUDO_READ("admin.sudo::read"),
    ADMIN_SUDO_CREATE("admin.sudo::create"),
    ADMIN_SUDO_UPDATE("admin.sudo::update"),
    ADMIN_SUDO_DELETE("admin.sudo::delete"),
    ADMIN_SUDO_PATCH("admin.sudo::patch"),
    ADMIN_SUDO_OPTIONS("admin.sudo::options"),
    ADMIN_SUDO_TRACE("admin.sudo::trace"),

    ADMIN_READ("admin::read"),
    ADMIN_CREATE("admin::create"),
    ADMIN_UPDATE("admin::update"),
    ADMIN_DELETE("admin::delete"),
    ADMIN_PATCH("admin::patch"),
    ADMIN_OPTIONS("admin::options"),
    ADMIN_TRACE("admin::trace"),

    MANAGER_USERS_READ("manager.users::read"),
    MANAGER_USERS_CREATE("manager.users::create"),
    MANAGER_USERS_UPDATE("manager.users::update"),
    MANAGER_USERS_DELETE("manager.users::delete"),
    MANAGER_USERS_PATCH("manager.users::patch"),
    MANAGER_USERS_OPTIONS("manager.users::options"),
    MANAGER_USERS_TRACE("manager.users::trace"),

    MANAGER_SECURITY_READ("manager.security::read"),
    MANAGER_SECURITY_CREATE("manager.security::create"),
    MANAGER_SECURITY_UPDATE("manager.security::update"),
    MANAGER_SECURITY_DELETE("manager.security::delete"),
    MANAGER_SECURITY_PATCH("manager.security::patch"),
    MANAGER_SECURITY_OPTIONS("manager.security::options"),
    MANAGER_SECURITY_TRACE("manager.security::trace"),

    USER_READ("user::read"),
    USER_CREATE("user::create"),
    USER_UPDATE("user::update"),
    USER_DELETE("user::delete"),
    USER_PATCH("user::patch"),
    USER_OPTIONS("user::options"),
    USER_TRACE("user::trace");

    companion object {
        fun from(permission: String): Permission? = entries.find { it.permission == permission }
    }
}