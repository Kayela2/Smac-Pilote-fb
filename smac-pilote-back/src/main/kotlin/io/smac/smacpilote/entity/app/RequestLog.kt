/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app

import jakarta.persistence.*
import org.hibernate.annotations.CreationTimestamp
import org.hibernate.annotations.UpdateTimestamp
import java.time.LocalDateTime
import java.util.*

@Entity
@Table(name = "request_log")
class RequestLog(

    @Column(name = "host")
    var host: String? = null,

    @Column(name = "user_")
    var user: String? = null,

    @Column(name = "client")
    var client: String? = null,

    @Column(name = "end_point")
    var endPoint: String? = null,

    @Column(name = "method")
    var method: String? = null,

    @Column(name = "accept")
    var accept: String? = null,

    @Column(name = "accept_language")
    var acceptLanguage: String? = null,

    @Column(name = "accept_encoding")
    var acceptEncoding: String? = null,

    @Column(name = "referer")
    var referer: String? = null,

    @Column(name = "authorization_")
    var authorization: String? = null,

    @Column(name = "authorization_type")
    var authorizationType: String? = null,

    @Column(name = "origin")
    var origin: String? = null,

    @Column(name = "connection")
    var connection: String? = null,

    @Column(name = "sec_fetch_dest")
    var secFetchDest: String? = null,

    @Column(name = "sec_fetch_mode")
    var secFetchMode: String? = null,

    @Column(name = "sec_fetch_site")
    var secFetchSite: String? = null,

    @Column(name = "sec_fetch_priority")
    var priority: String? = null

) {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    var id: UUID? = null

    @CreationTimestamp
    @Column(updatable = false, name = "created_at")
    var createdAt: LocalDateTime? = null

    @UpdateTimestamp
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null

}
