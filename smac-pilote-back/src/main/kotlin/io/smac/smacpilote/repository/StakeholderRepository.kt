package io.smac.smacpilote.repository

import io.smac.smacpilote.entity.app.Stakeholder
import io.smac.smacpilote.entity.app.enums.StakeholderPole
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface StakeholderRepository : JpaRepository<Stakeholder, UUID> {

    @Query("select s from Stakeholder s where s.numSAP = :numSAP")
    fun findByNumSAP(numSAP: Int): Optional<Stakeholder>

    @Query("select s from Stakeholder s where s.mail = :mail")
    fun findByMail(mail: String): Optional<Stakeholder>

    @Query("select s from Stakeholder s where s.phone = :phone")
    fun findByPhone(phone: String): Optional<Stakeholder>

    @Query("select s from Stakeholder s where s.fullName ilike %:fullName%")
    fun findByFullName(fullName: String, pageable: Pageable): Page<Stakeholder>

    @Query("select s from Stakeholder s where s.typePole = :typePole")
    fun findByTypePole(typePole: StakeholderPole, pageable: Pageable): Page<Stakeholder>

    @Query("select s from Stakeholder s where s.address ilike %:address%")
    fun findByAddress(address: String, pageable: Pageable): Page<Stakeholder>

}