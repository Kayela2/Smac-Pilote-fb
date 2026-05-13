/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.response

import io.smac.smacpilote.entity.app.enums.MessageType

abstract class Response(
    open var data: Any? = null,
    open var message: String? = null,
    var type: MessageType? = null
)