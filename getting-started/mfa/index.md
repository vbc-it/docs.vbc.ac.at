---
title: Set up multi-factor authentication (MFA)
description: Set up multi-factor authentication for your campus account and related services.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/getting-started/mfa/index.md
last_updated: '2026-10-16'
section: Getting started
audience:
- campus-users
tags:
- account-management
- identity-access
- configuration
status: current
---

# Set up multi-factor authentication (MFA)

## Overview

MFA protects your VBC account with a second factor in addition to your password. You can use these methods:

- **Microsoft Authenticator:** approve a notification on your phone, or enter a six-digit code from the app.
- **Passkey:** sign in with your face, fingerprint, PIN, or a security key, in Microsoft Authenticator or on another device.
- **Hardware token:** enter a code from a hardware token.

After you provide the second factor for a VBC service, you are not asked for it again on the same device every time you sign in.

Register at least two methods, for example Microsoft Authenticator and another passkey.

## Register MFA

### Install Microsoft Authenticator

On your phone, install **Microsoft Authenticator**. Scan the QR code for your phone with its camera, or open the store link on the phone. Other authenticator apps, such as Google Authenticator or Aegis Authenticator, can provide six-digit codes, but only Microsoft Authenticator supports notifications and passkeys.

#### iOS

![QR code linking to Microsoft Authenticator in the Apple App Store](<https://vbc-it.github.io/docs.vbc.ac.at/assets/qr/authenticator-ios.svg>)

[Microsoft Authenticator in the App Store](<https://apps.apple.com/app/microsoft-authenticator/id983156458>)

#### Android

![QR code linking to Microsoft Authenticator in Google Play](<https://vbc-it.github.io/docs.vbc.ac.at/assets/qr/authenticator-android.svg>)

[Microsoft Authenticator in Google Play](<https://play.google.com/store/apps/details?id=com.azure.authenticator>)

Open the app. If it asks, allow notifications.

### Register for the first time

On your computer, open [mfa.vbc.ac.at](<https://mfa.vbc.ac.at>) and sign in with your VBC user name, which is your email address.

> [!NOTE]
>
> **External CLIP users**
>
> Your full VBC user name is **`firstname.lastname@services.vbc.ac.at`**.

Microsoft shows **Let's keep your account secure** and guides you through adding Microsoft Authenticator:

1. Select **Next**. On **Install Microsoft Authenticator**, select **Next** once the app is on your phone.
2. On **Set up your account in app**, open Microsoft Authenticator on your phone and allow notifications if it asks. Select **Next** on your computer.
3. On **Scan the QR code**, select the QR code button at the bottom right of the app and scan the code on your computer screen. Select **Next**. If you don't see the button, select **+**, then **Work or school account**, then **Scan QR code**.
4. On **Let's try it out**, your computer shows a number. Enter it in the app on your phone to approve the test sign-in.
5. On **Authenticator Added**, select **Done**. Microsoft Authenticator is now your default sign-in method.

![Let's keep your account secure screen with a Next button](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/register-1-keep-account-secure.png>)

*Let's keep your account secure*

![Install Microsoft Authenticator screen with Google Play and App Store links and a Next button](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/register-2-install-authenticator.png>)

*Install Microsoft Authenticator*

![Set up your account in app screen: allow notifications, add an account, and select Work or school](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/register-3-set-up-account-in-app.png>)

*Set up your account in app*

![Scan the QR code screen; the QR code itself is hidden in this example](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/register-4-scan-qr-code.png>)

*Scan the QR code (hidden in this example)*

![Let's try it out screen showing the number 73 to enter in the app](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/register-5-try-it-out.png>)

*Let's try it out*

![Authenticator Added screen confirming it is now the default sign-in method, with a Done button](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/register-6-authenticator-added.png>)

*Authenticator Added*

![Microsoft Authenticator main screen with the round QR code button at the bottom right circled](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/authenticator-scan-qr-button.png>)

*In the app, select the QR code button to scan the code*

Microsoft opens the **Security info** page. Continue with the next section and add a second method, so you can still sign in when your phone is not available.

### Add more sign-in methods

Open [mfa.vbc.ac.at](<https://mfa.vbc.ac.at>) at any time to see your **Security info** page. Use it to add, change, or remove methods.

![Security info page listing sign-in methods: phone, password, Microsoft Authenticator, and passkeys, each with Change or Delete links, below an Add sign-in method button](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/security-info-methods.png>)

*The Security info page lists your registered sign-in methods*

Select **Add sign-in method** and choose a method:

![Add a sign-in method dialog offering Passkey in Microsoft Authenticator, Passkey, Microsoft Authenticator, Hardware token, and Alternate phone](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/assets/how-to-setup-multi-factor-authentication-mfa/add-sign-in-method.png>)

*Choose a method in the Add a sign-in method dialog*

- **Phone:** enter your mobile phone number, choose a text message or a call, and enter the six-digit code you receive. If you already registered a phone, the option is called **Alternate phone**.
- **Passkey in Microsoft Authenticator** or **Passkey:** sign in with your face, fingerprint, PIN, or a security key instead of a code. Follow the instructions on screen.
- **Microsoft Authenticator:** use this to move to a new phone. The steps are the same as in the first registration.

### Set the default sign-in method

The **Security info** page shows the method Microsoft uses when no passkey is available. To choose your preferred method, select **Change** next to it. The notification option is only available if you registered Microsoft Authenticator.

### Lost your phone?

Sign in with another registered method and remove the lost device on the **Security info** page. If you cannot sign in with any method, contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

## Note for Linux users

Up-to-date versions of the OpenConnect plugin for NetworkManager support MFA by default on many Linux distributions. When connecting to VPN, a window opens and asks for the second factor.

If your configuration does not support MFA, try the workaround with [openconnect-sso](<https://github.com/vlaci/openconnect-sso>). This was tested with version 0.8.0. Follow the installation instructions in the project documentation.

Depending on your local configuration, the following additional setting might be required. See also [openconnect-sso issue 81](<https://github.com/vlaci/openconnect-sso/issues/81>):

```text
openssl_conf = openssl_init

[openssl_init]
ssl_conf = ssl_sect

[ssl_sect]
system_default = system_default_sect

[system_default_sect]
Options = UnsafeLegacyRenegotiation
```

Put this configuration into a file named `my_ssl.conf`, then establish the VPN connection with:

```bash
OPENSSL_CONF=./my_ssl.conf openconnect-sso -s vpn.vbc.ac.at/AllSecure
```
