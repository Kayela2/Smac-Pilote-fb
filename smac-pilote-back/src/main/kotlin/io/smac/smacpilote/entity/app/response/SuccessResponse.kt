/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.entity.app.response

import io.smac.smacpilote.entity.app.enums.MessageType

class SuccessResponse(
    data: Any? = null,
    message: String? = null,
) : Response(
    data = data,
    message = message,
    type = MessageType.SUCCESS
)