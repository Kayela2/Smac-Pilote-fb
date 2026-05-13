/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.service.impl

import io.smac.smacpilote.entity.app.UserPhoto
import io.smac.smacpilote.entity.app.enums.ImageExtension
import io.smac.smacpilote.entity.app.enums.authorities.Role
import io.smac.smacpilote.entity.app.model.PictureModel
import io.smac.smacpilote.entity.app.request.UpdatePasswordRequest
import io.smac.smacpilote.entity.app.request.UpdateProfileRequest
import io.smac.smacpilote.entity.metier.Person
import io.smac.smacpilote.entity.metier.User
import io.smac.smacpilote.exception.NotFoundException
import io.smac.smacpilote.repository.UserPhotoRepository
import io.smac.smacpilote.repository.UserRepository
import io.smac.smacpilote.service.FileStorageService
import io.smac.smacpilote.service.UserService
import io.smac.smacpilote.utils.Utilities.Companion.getExtension
import io.smac.smacpilote.utils.Utilities.Companion.isNotAllowedExtension
import io.smac.smacpilote.utils.Utilities.Companion.sanitizeFileName
import io.smac.smacpilote.utils.Utilities.Companion.verifyUpdate
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.http.MediaType
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile
import java.nio.file.Files
import java.nio.file.Paths
import java.util.*

@Service
class UserServiceImpl(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val fileStorageService: FileStorageService,
    private val userPhotoRepository: UserPhotoRepository
) : UserService {

    @Throws(Exception::class)
    override fun update(request: UpdateProfileRequest): User? {
        val username: String = SecurityContextHolder.getContext().authentication?.name ?: return null

        val uses: Person = getByMatricule(username.toInt()).orElse(null) as? Person ?: return null

        if (request.firstName != null && !uses.firstName.equals(request.firstName))
            uses.firstName = request.firstName

        if (request.lastName != null && !uses.lastName.equals(request.lastName))
            uses.lastName = request.lastName

        return userRepository.saveAndFlush(uses)
    }

    @Throws(Exception::class)
    override fun update(request: UpdatePasswordRequest): User? {
        if (!verifyUpdate(request))
            return null

        val username: String = SecurityContextHolder.getContext().authentication?.name ?: return null
        val user: User = getByMatricule(username.toInt()).orElse(null) ?: return Person(firstName = "#")

        if (!user.password.equals(request.oldPassword))
            return Person(firstName = "##")

        user.passwordH = passwordEncoder.encode(request.newPassword)

        return userRepository.saveAndFlush(user)
    }

    @Throws(Exception::class)
    override fun changePicture(userId: UUID, file: MultipartFile): UserPhoto? {
        val user = getById(userId).orElse(null) ?: throw NotFoundException("User with userId=[$userId] not found")

        if (isNotAllowedExtension(
                ImageExtension.fromString(
                    getExtension(
                        sanitizeFileName(
                            Objects.requireNonNull<String>(
                                file.originalFilename
                            )
                        )
                    )
                )
            )
        ) return null

        var photo: UserPhoto? = getUserPhoto(userId).orElse(null)// ?: return UserPhoto(profilePicture = "#")

        val filePath =
            fileStorageService.storeFile(file, userId, "profile-picture") ?: return UserPhoto(profilePicture = "#")

        if (filePath.startsWith("Could not store file")) return UserPhoto(profilePicture = "##")

        if (photo == null) {
            photo = UserPhoto(id = user.id, matricule = user.matricule, profilePicture = filePath)
        }
        else
            photo.profilePicture = filePath

        return userPhotoRepository.saveAndFlush(photo)
    }

    @Throws(Exception::class)
    override fun getProfilePicture(userId: UUID): PictureModel? {
        val photo: UserPhoto = getUserPhoto(userId).orElse(null) ?: return PictureModel(fileName = "#")
        val photoPath: String? = photo.profilePicture

        if (photoPath.isNullOrBlank()) {
            return PictureModel(fileName = "##")
        }

        val path = Paths.get(photoPath)
        if (!Files.exists(path)) {
            return PictureModel(fileName = "###")
        }

        val bytes = Files.readAllBytes(path)
        var contentType = Files.probeContentType(path)
        if (contentType == null) contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE

        return PictureModel(fileName = path.fileName.toString(), bytes = bytes, contentType = contentType)
    }

    @Throws(Exception::class)
    override fun delete(userId: UUID): String {
        val id: UUID = getById(userId).orElse(null)?.id ?: return "User doesn't exist"

        userRepository.deleteById(id)
        return "User id=[$userId] deleted"
    }

    @Throws(Exception::class)
    override fun getById(userId: UUID): Optional<User> {
        return userRepository.findById(userId)
    }

    @Throws(Exception::class)
    override fun getUserPhoto(userId: UUID): Optional<UserPhoto> {
        return userPhotoRepository.findById(userId)
    }

    @Throws(Exception::class)
    override fun getUserPhoto(matricule: Int): Optional<UserPhoto> {
        return userPhotoRepository.findByMatricule(matricule)
    }

    @Throws(Exception::class)
    override fun getMe(): Optional<User>? {
        val username: String = SecurityContextHolder.getContext().authentication?.name ?: return null
        return userRepository.findByMatricule(username.toInt())
    }

    @Throws(Exception::class)
    override fun getAll(pageable: Pageable): Page<User> {
        return userRepository.findAll(pageable)
    }

    @Throws(Exception::class)
    override fun getByRole(role: Role, pageable: Pageable): Page<User> {
        return userRepository.findByRole(role, pageable)
    }

    @Throws(Exception::class)
    override fun getByPhone(phone: String, pageable: Pageable): Page<User> {
        return userRepository.findByPhone(phone, pageable)
    }

    @Throws(Exception::class)
    override fun getByMatricule(matricule: Int): Optional<User> {
        return userRepository.findByMatricule(matricule)
    }

    @Throws(Exception::class)
    override fun lockAccount(id: UUID): String {
        val uses: User = getById(id).orElse(null) ?: return "User doesn't exist"

        uses.locked = true
        userRepository.saveAndFlush(uses)
        return "User locked"
    }

    @Throws(Exception::class)
    override fun unLockAccount(id: UUID): String {
        val uses: User = getById(id).orElse(null) ?: return "User doesn't exist"

        uses.locked = false
        userRepository.saveAndFlush(uses)
        return "User unlocked"
    }
}
