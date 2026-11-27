---
title: Network access and VPN
description: Connect to campus network services, Wi-Fi, and VPN access from managed and remote devices.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md
last_updated: '2026-11-25'
section: Getting started
audience:
- campus-users
tags:
- access
- networking
- remote-access
status: current
---

# Network access and VPN

The institute's internal networks are secured by an access control system, requiring all devices needing access to internal services or resources to be registered with the IT Servicedesk. If you ordered your device through the IT Department, the necessary network configuration is included in the initial configuration. If you experience connectivity issues after reinstalling the operating system, please bring your device to the IT Servicedesk if possible, or contact them directly for assistance.

## Mobile phones

For mobile devices, such as phones and tablets, use the `VBC` Wi-Fi network with your institute credentials. It provides unlimited internet access while direct access to internal IT resources is blocked. Contact the IT Servicedesk if you need internal network access with your phone or tablet.

### Private devices

To access internal resources with a private computer, install a VPN client and profile. Use the `vpn-vbc-only-secure` profile described below. This VPN profile gives you limited access to internal campus services, such as HPC and most websites, but you cannot access central file storage from a private device.

### Work from home with VPN

To connect to the institute network from other locations, install a VPN client on your computer. IT provides three VPN profiles.

### VPN profile `vpn-vbc`

**Use case:** Access to a broad range of campus services, including central storage and journals.

**Authentication:** Computer certificate.

> [!NOTE]
>
> All traffic is routed through the VPN tunnel, including internet traffic.

> [!WARNING]
>
> This profile only works with devices managed by VBC Campus IT. It does not work with private devices.

### VPN profile `vpn-vbc-only-secure`

**Use case:** Access to most internal websites and the HPC compute cluster from a private device. Journal access does **not** work with this profile.

**Authentication:** VBC email address, password, and [multi-factor authentication (MFA)](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/index.md>).

> [!NOTE]
>
> Traffic to campus services is routed through the VPN, while all public internet requests are not sent through the VPN tunnel and use your regular (home) internet connection.

[![Cisco AnyConnect VPN client showing vpn-vbc-only-secure profile](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/network-access-and-vpn/Legacy-image-2.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/network-access-and-vpn/Legacy-image-2.png>)

Cisco AnyConnect VPN client showing the vpn-vbc-only-secure profile for private devices

If you do not see this profile in your VPN client, sign in to [vpn.vbc.ac.at/AllSecure](<https://vpn.vbc.ac.at/AllSecure>) with your VBC credentials for installation, or enter this address in your VPN client.

Linux users might need to install additional authentication tools. See the [MFA note for Linux users](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/index.md#note-for-linux-users>).

### Connect from private devices

[![for private devices, use this connect URL](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/network-access-and-vpn/for-private-devices-use-this-connect-URL.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/network-access-and-vpn/for-private-devices-use-this-connect-URL.png>)

VPN connect URL for private device access

> [!NOTE]
>
> For private devices, use this connect URL: [https://vpn.vbc.ac.at/AllSecure](<https://vpn.vbc.ac.at/AllSecure>).

### VPN profile `vpn-vbc-journal`

**Use case:** Access to journals and to other external sites that only accept the institute IP address, such as the [ASC projects portal for MUSICA](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/musica/index.md#if-you-are-at-an-oeaw-institute>). This profile does not provide access to campus services.

**Authentication:** User name, password, and [multi-factor authentication (MFA)](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/index.md>).

All traffic is routed through the VPN tunnel, including internet traffic, so you can access journals and papers from the institute IP address.

If you do not see this profile in your VPN client, sign in to [https://vpn.vbc.ac.at/Journal](<https://vpn.vbc.ac.at/Journal>) with your VBC credentials for installation, or enter this address in your VPN client.

### Installation

We recommend the *Cisco AnyConnect client* which can be installed from the Managed Software Center on both Windows and Mac computers.
