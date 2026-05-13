/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.metier

import com.fasterxml.jackson.annotation.JsonIgnore
import io.smac.smacpilote.entity.app.enums.authorities.Role
import jakarta.persistence.*
import org.hibernate.annotations.CreationTimestamp
import org.hibernate.annotations.UpdateTimestamp
import org.springframework.security.core.GrantedAuthority
import org.springframework.security.core.userdetails.UserDetails
import java.time.LocalDateTime
import java.util.*

@Entity
@Table(name = "user_table")
@Inheritance(strategy = InheritanceType.JOINED)
class User(

    @Column(name = "matricule", nullable = false, unique = true, length = 10)
    var matricule: Int? = null,

    @Column(name = "password", nullable = false)
    @JsonIgnore
    var passwordH: String? = null,

    @Enumerated(EnumType.STRING)
    var role: Role? = null

) : UserDetails {

    constructor(matricule: Int?) : this(matricule, null, null)

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @JsonIgnore
    var id: UUID? = null

    @Column(name = "phone")
    var phone: String? = null

    @Column(name = "enabled", nullable = false)
    @JsonIgnore
    var enabled = true

    @Column(name = "locked", nullable = false)
    @JsonIgnore
    var locked = false

    @CreationTimestamp
    @Column(updatable = false, name = "created_at")
    var createdAt: LocalDateTime? = null

    @UpdateTimestamp
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null

    @JsonIgnore
    override fun getAuthorities(): Collection<GrantedAuthority> {
        return role!!.getAuthorities()
    }

    @JsonIgnore
    override fun getPassword(): String? {
        return passwordH
    }

    @JsonIgnore
    override fun getUsername(): String {
        return matricule.toString()
    }

    @JsonIgnore
    override fun isAccountNonExpired(): Boolean {
        return true
    }

    @JsonIgnore
    override fun isAccountNonLocked(): Boolean {
        return true
    }

    @JsonIgnore
    override fun isCredentialsNonExpired(): Boolean {
        return true
    }

    @JsonIgnore
    override fun isEnabled(): Boolean {
        return true
    }

    @PrePersist
    @PreUpdate
    private fun normalizeData() {

        if (phone != null) {
            this.phone = phone!!.replace("[^0-9+]".toRegex(), "")
        }
    }

}
