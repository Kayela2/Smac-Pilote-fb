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
@Table(name = "task")
class Task(

    @Column(name = "site")
    var site: String? = null,

    @Column(name = "anomaly_ref")
    var anomalyRef: String? = null,

    @Column(name = "corrective_action")
    var correctiveAction: String? = null,

    @Column(name = "responsible")
    var responsible: String,

    @Column(name = "start_date")
    var startDate: LocalDateTime? = null,

    @Column(name = "due_date")
    var dueDate: LocalDateTime? = null,

    @Enumerated(EnumType.STRING)
    var status: ProcessStatus

) {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    //@JsonIgnore
    var id: UUID? = null

    @Column(name = "progress")
    var progress: Int? = null

    @Column(name = "child_index")
    var childIndex: Int? = null

    @ManyToMany(cascade = [CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH])
    var previous: MutableSet<Task>? = null

    @OneToMany(cascade = [CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH])
    var children: MutableSet<Task>? = null

    @CreationTimestamp
    @Column(updatable = false, name = "created_at")
    var createdAt: LocalDateTime? = null

    @UpdateTimestamp
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null

    fun addChild(child: Task): Boolean {
        if (this.children == null) {
            this.children = mutableSetOf(child)
            return true
        }
        else return this.children!!.add(child)
    }

    fun addPrevious(previous: Task): Boolean {
        if (this.previous == null) {
            this.previous = mutableSetOf(previous)
            return true
        }
        else return this.previous!!.add(previous)
    }

    fun childrenCount(): Int {
        return children?.size ?: 0
    }
}

