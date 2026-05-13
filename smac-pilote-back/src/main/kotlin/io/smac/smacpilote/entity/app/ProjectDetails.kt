package io.smac.smacpilote.entity.app

import io.smac.smacpilote.entity.app.enums.MarketType
import io.smac.smacpilote.entity.app.enums.ProjectTechnicity
import io.smac.smacpilote.entity.app.enums.ProjectType
import jakarta.persistence.*
import org.hibernate.annotations.CreationTimestamp
import org.hibernate.annotations.UpdateTimestamp
import java.time.LocalDateTime
import java.time.LocalTime
import java.util.*

@Entity
@Table(name = "project_details")
class ProjectDetails(

    @Column(name = "client")
    var client: String? = null,

    @Column(name = "final_client")
    var finalClient: String? = null,

    @Column(name = "address")
    var address: String? = null,

    @Column(name = "contact")
    var contact: String? = null,

    @Column(name = "responsible")
    var responsible: String? = null,

    @Column(name = "architectural_design")
    var architecturalDesign: String? = null,

    @Column(name = "start_date")
    var startDate: LocalDateTime? = null,

    @Column(name = "expected_end_date")
    var expectedEndDate: LocalDateTime? = null,

    @Column(name = "offer_submission_date")
    var offerSubmissionDate: LocalDateTime? = null,

    @Column(name = "response_deadline")
    var responseDeadline: LocalTime? = null,

    @Column(name = "target_date_smac_work")
    var targetDateSMACWork: LocalDateTime? = null,

    @Enumerated(EnumType.STRING)
    var marketType: MarketType? = null,

    @Enumerated(EnumType.STRING)
    var projectType: ProjectType? = null,

    @Column(name = "site_visit")
    var siteVisit: Boolean = false,

    @Column(name = "cluster_quote")
    var clusterQuote: String? = null,

    @Column(name = "need_delegated_authority")
    var needDelegatedAuthority: Boolean = false,

    @Enumerated(EnumType.STRING)
    var technicity: ProjectTechnicity? = null,

    @Column(name = "link_to_ao")
    var linkToAo: String? = null,

    @Column(name = "technical_description", length = 100000)
    var technicalDescription: String? = null

) {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    //@JsonIgnore
    var id: UUID? = null

    @CreationTimestamp
    @Column(updatable = false, name = "created_at")
    var createdAt: LocalDateTime? = null

    @UpdateTimestamp
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null

}