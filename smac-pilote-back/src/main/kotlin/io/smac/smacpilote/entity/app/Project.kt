/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app

import io.smac.smacpilote.entity.app.enums.ProcessStatus
import jakarta.persistence.*
import org.hibernate.annotations.CreationTimestamp
import org.hibernate.annotations.UpdateTimestamp
import java.time.LocalDateTime
import java.util.*

@Entity
@Table(name = "project")
class Project(

    @Column(name = "code_otp", unique = true)
    var codeOTP: Int,

    @Column(name = "name", unique = true)
    var name: String? = null,

    @Column(name = "team")
    var team: String? = null,

    @Column(name = "client")
    var client: String? = null,

    @Column(name = "address")
    var address: String? = null,

    @Column(name = "progress", nullable = false)
    var progress: Float,

    @Enumerated(EnumType.STRING)
    var status: ProcessStatus

) {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    //@JsonIgnore
    var id: UUID? = null

    @OneToMany(cascade = [CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH])
    var tasks: MutableSet<Task>? = null

    @OneToOne(cascade = [CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH],)
    var projectDetails: ProjectDetails? = null

    @OneToMany(cascade = [CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH])
    var stakeholders: MutableSet<Stakeholder>? = null

    @CreationTimestamp
    @Column(updatable = false, name = "created_at")
    var createdAt: LocalDateTime? = null

    @UpdateTimestamp
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null

    fun addStakeholder(stakeholder: Stakeholder): Boolean {
        if (this.stakeholders == null) {
            this.stakeholders = mutableSetOf(stakeholder)
            return true
        }
        else return this.stakeholders!!.add(stakeholder)
    }

    fun addTask(task: Task): Boolean {
        if (this.tasks == null) {
            this.tasks = mutableSetOf(task)
            return true
        }
        else return this.tasks!!.add(task)
    }

}

