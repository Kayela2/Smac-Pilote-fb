package io.smac.smacpilote

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
//@EnableSpringDataWebSupport(pageSerializationMode = VIA_DTO)
class SmacPiloteApplication

fun main(args: Array<String>) {
    runApplication<SmacPiloteApplication>(*args)
}
