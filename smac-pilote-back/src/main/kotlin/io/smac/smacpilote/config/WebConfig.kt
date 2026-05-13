/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.config

import org.springframework.context.annotation.Configuration
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer

@Configuration
class WebConfig : WebMvcConfigurer {
    override fun addViewControllers(registry: ViewControllerRegistry) {
        // Serve the SPA entry for the root
        registry.addViewController("/").setViewName("forward:/index.html")

        // Do NOT map patterns like "/**" here; let static resources resolve normally,
        // otherwise .js files get forwarded to index.html and lose their MIME type.

        // Any non-API path -> index.html (supports Angular deep links)
//        registry.addViewController("/{spring:\\w+}").setViewName("forward:/index.html")
    }
}