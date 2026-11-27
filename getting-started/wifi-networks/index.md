---
title: WiFi networks
description: Connect to VBC campus Wi-Fi networks and understand available wireless access options.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/wifi-networks/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/wifi-networks/index.md
last_updated: '2026-10-12'
section: Getting started
audience:
- campus-users
tags:
- access
- networking
- configuration
status: current
---

# WiFi networks

Depending on your device type, connect to one of these networks:

| Wi-Fi network name | Authentication type | Authorized devices | Network access |
| --- | --- | --- | --- |
| VBC | Certificate-based | Managed clients. Do not use for mobile phones. | Internal access |
| VBC | User name and password with VBC account. Use your email address as the user name. | Any client | Internet only |
| eduroam | User name and password with VBC account. Use your email address as the user name. | Any client | Internet only |
| VBC\_Guest | Pre-shared key posted at the IMP and IMBA/GMI reception. Use only when no other option fits. See [Wi-Fi guest access](<https://apps.vbc.ac.at/wifi/>). | Any client | Internet only |

## WiFi coverage

Wi-Fi coverage is available in these buildings:

| Building | Address | VBC Wi-Fi | eduroam Wi-Fi | VBC\_Guest Wi-Fi |
| --- | --- | --- | --- | --- |
| IMP | Campus-Vienna-Biocenter 1 | Yes | Yes | Yes |
| IMBA/GMI | Dr. Bohr-Gasse 3 | Yes | Yes | Yes |
| VBC6 | Dr. Bohr-Gasse 7 | Yes | Yes | Yes |
| VBC2 | Viehmarktgasse 2a | partial | partial | partial |
| Thousands of other institutions | [eduroam location map](<https://monitor.eduroam.org/map_service_loc.php>) | No | Yes | No |

## Connection settings

When connecting with user name and password, use the following options. Depending on the client device, the connection might auto-detect the settings or ask for parameters.

| Setting | Value |
| --- | --- |
| Phase 1 | PEAP |
| Phase 2 | MSCHAPv2 |
| Server certificate validation | Enabled. Never choose **Do not validate**. |
| Server name | `wifiportal.vbc.ac.at` |
| Server organization | Vienna Biocenter - Wissenschaftliche Standortgemeinschaft |
| Certificate issuer (CA) | GEANT TLS RSA 1 |
| Issuer organization | Hellenic Academic and Research Institutions CA |
| Root CA | HARICA TLS RSA Root CA 2021 |

When your device shows the server certificate, compare it with the values in the table before you accept it. If your device offers a field for the server name, enter `wifiportal.vbc.ac.at`. Do not use `vbc.ac.at` as the server name.

> [!WARNING]
>
> If the certificate details do not match the table, or your device cannot validate the certificate, stop and do not enter your password. Another access point might be pretending to be the VBC network. Contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

[![WiFi network connection settings dialog with PEAP and MSCHAPv2 configuration](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/wifi-networks/Legacy-image.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/wifi-networks/Legacy-image.png>)

WiFi network connection settings dialog with PEAP and MSCHAPv2 authentication configuration
