/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service

import io.smac.smacpilote.entity.app.UserPhoto
import io.smac.smacpilote.entity.app.enums.authorities.Role
import io.smac.smacpilote.entity.app.model.PictureModel
import io.smac.smacpilote.entity.app.request.UpdatePasswordRequest
import io.smac.smacpilote.entity.app.request.UpdateProfileRequest
import io.smac.smacpilote.entity.metier.User
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.web.multipart.MultipartFile
import java.util.*

interface UserService {

    /**
     * @param request new user data
     * @return updated user
     */
    @Throws(Exception::class)
    fun update(request: UpdateProfileRequest): User?

    /**
     * @param request
     * @return updated user
     */
    @Throws(Exception::class)
    fun update(request: UpdatePasswordRequest): User?

    /**
     * @param userId   userId of the user to update the profile-picture
     * @param file picture to be updated
     * @return updated user if all it's ok | null if the profile picture's extension isn't allowed | User.builder().profilePicture("###").build() if something went wrong
     */
    @Throws(Exception::class)
    fun changePicture(userId: UUID, file: MultipartFile): UserPhoto?

    /**
     * @param userId id of the student to retrieve the profile picture
     * @return profile picture of the student with the given id
     */
    @Throws(Exception::class)
    fun getProfilePicture(userId: UUID): PictureModel?

    /**
     * @param userId
     * @return
     */
    @Throws(Exception::class)
    fun delete(userId: UUID): String

    /**
     * @param userId id of the user to be retrieved
     * @return user with the given id
     */
    @Throws(Exception::class)
    fun getById(userId: UUID): Optional<User>

    /**
     * @param userId id of the user to retrieve a profile picture
     * @return user_photo with the given id
     */
    @Throws(Exception::class)
    fun getUserPhoto(userId: UUID): Optional<UserPhoto>

    /**
     * @param matricule of the user to retrieve a profile picture
     * @return user_photo with the given matricule
     */
    @Throws(Exception::class)
    fun getUserPhoto(matricule: Int): Optional<UserPhoto>

    /**
     * @return the current user
     */
    @Throws(Exception::class)
    fun getMe(): Optional<User>?

    /**
     * @param pageable
     * @return
     */
    @Throws(Exception::class)
    fun getAll(pageable: Pageable): Page<User>

    /**
     * @param role     of the users to be retrieved
     * @param pageable
     * @return list of users with the given role
     */
    @Throws(Exception::class)
    fun getByRole(role: Role, pageable: Pageable): Page<User>

    /**
     * @param phone     of the users to be retrieved
     * @param pageable
     * @return list of users with the given phone
     */
    @Throws(Exception::class)
    fun getByPhone(phone: String, pageable: Pageable): Page<User>

    /**
     * @param matricule of the user to be retrieved
     * @return user with the given matricule
     */
    @Throws(Exception::class)
    fun getByMatricule(matricule: Int): Optional<User>

    /**
     * @param id id of the user to be locked
     * @return message of the result
     */
    @Throws(Exception::class)
    fun lockAccount(id: UUID): String

    /**
     * @param id id of the user to be unlocked
     * @return message of the result
     */
    @Throws(Exception::class)
    fun unLockAccount(id: UUID): String

}
