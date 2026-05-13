/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

package io.smac.smacpilote.utils

import jakarta.servlet.http.HttpServletRequest
import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Bean
import org.springframework.stereotype.Component
import java.net.InetAddress
import java.net.NetworkInterface
import java.net.UnknownHostException

@Component
class IpUtils {

    @Value($$"${application.cors.origin.allowed}")
    private val allowedOrigins: String? = null

    @Value($$"${server.port}")
    private val serverPort: Long? = null

    companion object {

        /**
         * Get client IP address from request, considering proxies.
         */
        @Throws(UnknownHostException::class)
        fun getClientIp(request: HttpServletRequest): String {
            val headers = arrayOf(
                "X-Forwarded-For",
                "Proxy-Client-IP",
                "WL-Proxy-Client-IP",
                "HTTP_X_FORWARDED_FOR",
                "HTTP_X_FORWARDED",
                "HTTP_X_CLUSTER_CLIENT_IP",
                "HTTP_CLIENT_IP",
                "HTTP_FORWARDED_FOR",
                "HTTP_FORWARDED",
                "HTTP_VIA",
                "REMOTE_ADDR"
            )

            for (header in headers) {
                val ip = request.getHeader(header)
                if (ip != null && !ip.isEmpty() && !"unknown".equals(ip, ignoreCase = true)) {
                    // X-Forwarded-For may contain multiple IPs, client is first
                    return ip.split(",".toRegex()).dropLastWhile { it.isEmpty() }.toTypedArray()[0].trim { it <= ' ' }
                }
            }

            return request.remoteAddr // fallback
        }

/*
        @Throws(UnknownHostException::class)
        @Bean
        fun getServerIp(): String {
            val ip = InetAddress.getLocalHost()
            return ip.hostAddress
        }
*/

        @Bean
        @Throws(UnknownHostException::class)
        fun getServerIp(): String {
            try {
                // Parcourt toutes les interfaces réseau
                val interfaces = NetworkInterface.getNetworkInterfaces()
                while (interfaces.hasMoreElements()) {
                    val networkInterface = interfaces.nextElement()

                    // Ignore les interfaces désactivées ou loopback
                    if (networkInterface.isLoopback || !networkInterface.isUp) {
                        continue
                    }

                    val addresses = networkInterface.inetAddresses
                    while (addresses.hasMoreElements()) {
                        val address = addresses.nextElement()

                        // Vérifie que c'est une adresse IPv4 non-loopback et non-link-local
                        if (!address.isLoopbackAddress &&
                            !address.isLinkLocalAddress &&
                            address.hostAddress.indexOf(':') == -1) { // IPv4 seulement
                            return address.hostAddress
                        }
                    }
                }
            } catch (e: Exception) {
                e.printStackTrace()
            }

            // Fallback vers la méthode par défaut
            return InetAddress.getLocalHost().hostAddress
        }

        @Throws(UnknownHostException::class)
        @Bean
        fun getCanonicalHostName(): String {
            val ip = InetAddress.getLocalHost()
            return ip.canonicalHostName
        }

    }

}