package io.smac.smacpilote.repository

import io.smac.smacpilote.entity.app.ProjectDetails
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface ProjectDetailsRepository : JpaRepository<ProjectDetails, UUID> {
}