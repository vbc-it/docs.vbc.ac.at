---
title: Use hardware keys for SSH
description: Register a Touch ID or YubiKey secure hardware key as an alternative to certificate-based SSH authentication.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-hardware-keys/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-hardware-keys/index.md
last_updated: '2026-10-30'
section: Research computing
audience:
- hpc-users
- service-owners
tags:
- access
- identity-access
- remote-access
- ssh
status: current
---

# Use hardware keys for SSH

Secure hardware keys (Touch ID / secure enclave, YubiKey, etc.) may be used instead of the regular certificate-based flow described in [Set up SSH access](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/ssh-certificates-and-jump-hosts/index.md>), but support may vary by hardware. The snippets below are for advanced users only.

Both examples below add a `Match tagged <name>` block to your SSH config. A tagged block only applies when you explicitly select it with `ssh -P <name> example.com` — it does not affect your regular certificate-based connections. This lets you register a hardware key identity without changing default SSH behavior. You can also reuse a tag inside a `Host` block with a plain `Tag <tagname>` line; see the `ssh_config` man page for the full syntax.

> [!WARNING]
>
> **Support is best effort**
>
> Hardware key support depends on your operating system and OpenSSH build. IT helps with setup and troubleshooting on a best-effort basis, but cannot guarantee that hardware keys work on every operating system, Linux distribution, or setup.

---

## macOS secure enclave and Touch ID

See also: [gist.github.com/arianvp/5f59f1783e3eaf1a2d4cd8e952bb4acf](<https://gist.github.com/arianvp/5f59f1783e3eaf1a2d4cd8e952bb4acf>)

First, create the Touch ID identity with Apple's `sc_auth` tool. Use the non-exportable `p-256-ne` key type — the private key never leaves this Mac's Secure Enclave, which is what makes it safe to register. Give it a descriptive label with `-l` so you can recognize it later in `sc_auth list-ctk-identities`:

```bash
sc_auth create-ctk-identity -l vbc_touchid -k p-256-ne -t bio
```

> [!NOTE]
>
> **Non-exportable by design**
>
> This key type cannot be backed up or copied to another machine — that's intentional, since a key that could be exported would also be a key that could be stolen. Setting up a new Mac is just as simple: create a new identity there and register its public key the same way you registered this one (see the registration step in your target system's guide, for example [Access CBE.next with SSH](<https://vbc-it.github.io/docs.vbc.ac.at/research-computing/cbe/ssh-system-access/index.md#good-to-know>)).

Confirm the identity was created:

```console
% sc_auth list-ctk-identities
Key Type Public Key Hash                          Prot Label       Common Name Email Address Valid To        Valid
p-256-ne 45B989D86FA093700F4A23CA26EA9B6CB6B6A5C1 bio  vbc_touchid vbc_touchid               17.02.27, 15:46 YES
```

> [!WARNING]
>
> **The label above does not carry into the exported file**
>
> `ssh-keygen -K` always writes resident keys as `id_ecdsa_sk_rk` / `id_ecdsa_sk_rk.pub` — it ignores both the `sc_auth` label and `ssh-keygen -C`. Run it directly inside `~/.ssh` and it silently overwrites any `id_ecdsa_sk_rk*` files already there, for example from an earlier Touch ID setup. Export into a scratch subdirectory first, then move and rename the result so nothing gets clobbered:
>
> ```bash
> mkdir -p ~/.ssh/tmp-touchid && cd ~/.ssh/tmp-touchid
> ssh-keygen -w /usr/lib/ssh-keychain.dylib -K -N ""
> mv id_ecdsa_sk_rk ../id_ecdsa_sk_rk_vbc_touchid
> mv id_ecdsa_sk_rk.pub ../id_ecdsa_sk_rk_vbc_touchid.pub
> cd .. && rmdir tmp-touchid
> ```
>
> Then set a matching comment on the public key, so the identity is recognizable later — for example in `ssh-add -l` — instead of showing the generic `ssh:` comment `ssh-keygen -K` leaves behind:
>
> ```bash
> ssh-keygen -c -C vbc_touchid -f ~/.ssh/id_ecdsa_sk_rk_vbc_touchid -P ""
> ```

Tagged config (use with `ssh -P touchid`):

```text
Match tagged touchid
  IdentitiesOnly yes
  IdentityFile ~/.ssh/id_ecdsa_sk_rk_vbc_touchid
  SecurityKeyProvider /usr/lib/ssh-keychain.dylib
  PreferredAuthentications publickey
```

---

## YubiKey

### macOS

See also: [gist.github.com/jaybuidl/d42145c32adc48ba6ecc89f73c6bb0c9](<https://gist.github.com/jaybuidl/d42145c32adc48ba6ecc89f73c6bb0c9>)

Install libsk-libfido2 (macOS/Homebrew):

```bash
brew tap theseal/ssh-askpass
brew install michaelroosz/ssh/libsk-libfido2
```

**Create the key (first time).** Unlike Touch ID, a YubiKey has no pre-existing identity to build on — generate a new resident key directly on the device. `-O resident` stores the key handle on the YubiKey itself (so it can be recovered on another machine later), and `-O application=ssh:vbc_yubi` gives it a distinct label. Because this is a normal key-generation call (not a `-K` download), `-f` and `-C` take effect immediately, so the file is already correctly named with no rename step needed:

```bash
ssh-keygen -t ed25519-sk -O resident -O application=ssh:vbc_yubi -O verify-required \
    -w /usr/local/lib/libsk-libfido2.dylib \
    -f ~/.ssh/id_ed25519_sk_rk_vbc_yubi -C vbc_yubi
```

This prompts you to touch the YubiKey (and enter its PIN, if `verify-required` is honored) and writes `~/.ssh/id_ed25519_sk_rk_vbc_yubi` and `.pub` directly.

**Recover the key on a new machine.** If the resident key already exists on the YubiKey from a previous setup, download it instead of creating a new one — using the same protective pattern as Touch ID: export into a scratch subdirectory first, so an existing `id_*_sk_rk*` file from another setup isn't silently overwritten, then rename and set a comment. (The download may already use an application-specific filename rather than the plain `id_ed25519_sk_rk` — rename whatever file `ssh-keygen -K` actually produced.)

```bash
mkdir -p ~/.ssh/tmp-yubi && cd ~/.ssh/tmp-yubi
ssh-keygen -K -w /usr/local/lib/libsk-libfido2.dylib
mv id_ed25519_sk_rk ../id_ed25519_sk_rk_vbc_yubi
mv id_ed25519_sk_rk.pub ../id_ed25519_sk_rk_vbc_yubi.pub
cd .. && rmdir tmp-yubi
ssh-keygen -c -C vbc_yubi -f ~/.ssh/id_ed25519_sk_rk_vbc_yubi -P ""
```

Tagged config (use with `ssh -P yubi`):

```text
Match tagged yubi
  IdentitiesOnly yes
  IdentityFile ~/.ssh/id_ed25519_sk_rk_vbc_yubi
  SecurityKeyProvider /usr/local/lib/libsk-libfido2.dylib
  PreferredAuthentications publickey
```

### Linux

Current Linux distributions ship an OpenSSH client with YubiKey support built in. You do not need to install extra libraries or configure a `SecurityKeyProvider`.

**Check your OpenSSH version.** The commands below need OpenSSH 8.4 or later:

```bash
ssh -V
```

The first number in the output is the version, for example:

```console
OpenSSH_9.6p1 Ubuntu-3ubuntu13.20, OpenSSL 3.0.13 30 Jan 2024
```

Debian 11 and later, Ubuntu 22.04 and later, RHEL 9 and later, Fedora, and openSUSE meet this requirement. Older releases, such as Ubuntu 20.04 and RHEL 8, do not. If your version is older than 8.4, update your distribution. If you cannot update, open an [IT Servicedesk ticket](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

**Create the key (first time).** Unlike Touch ID, a YubiKey has no pre-existing identity to build on — generate a new resident key directly on the device. `-O resident` stores the key handle on the YubiKey itself (so it can be recovered on another machine later), and `-O application=ssh:vbc_yubi` gives it a distinct label. Because this is a normal key-generation call (not a `-K` download), `-f` and `-C` take effect immediately, so the file is already correctly named with no rename step needed:

```bash
ssh-keygen -t ed25519-sk -O resident -O application=ssh:vbc_yubi -O verify-required \
    -f ~/.ssh/id_ed25519_sk_rk_vbc_yubi -C vbc_yubi
```

This prompts you to touch the YubiKey (and enter its PIN, if `verify-required` is honored) and writes `~/.ssh/id_ed25519_sk_rk_vbc_yubi` and `.pub` directly.

If the command fails with `internal security key support not enabled`, your distribution built OpenSSH without YubiKey support. Update your distribution or open an [IT Servicedesk ticket](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

**Recover the key on a new machine.** If the resident key already exists on the YubiKey from a previous setup, download it instead of creating a new one — using the same protective pattern as Touch ID: export into a scratch subdirectory first, so an existing `id_*_sk_rk*` file from another setup isn't silently overwritten, then rename and set a comment. (The download may already use an application-specific filename rather than the plain `id_ed25519_sk_rk` — rename whatever file `ssh-keygen -K` actually produced.)

```bash
mkdir -p ~/.ssh/tmp-yubi && cd ~/.ssh/tmp-yubi
ssh-keygen -K
mv id_ed25519_sk_rk ../id_ed25519_sk_rk_vbc_yubi
mv id_ed25519_sk_rk.pub ../id_ed25519_sk_rk_vbc_yubi.pub
cd .. && rmdir tmp-yubi
ssh-keygen -c -C vbc_yubi -f ~/.ssh/id_ed25519_sk_rk_vbc_yubi -P ""
```

Tagged config (use with `ssh -P yubi`):

```text
Match tagged yubi
  IdentitiesOnly yes
  IdentityFile ~/.ssh/id_ed25519_sk_rk_vbc_yubi
  PreferredAuthentications publickey
```

> [!NOTE]
>
> **GNOME users: unexpected graphical prompt instead of a touch/PIN prompt**
>
> On GNOME desktops, `SSH_AUTH_SOCK` often points at `gcr-ssh-agent` instead of a plain `ssh-agent`. `gcr-ssh-agent` has its own prompt UI and ignores `SSH_ASKPASS` entirely, so it can pop a GTK dialog (or silently fail to prompt) instead of the touch/PIN flow you expect. If you hit this, add `IdentityAgent none` to the tagged block above to bypass the agent for this connection and negotiate the key directly:
>
> ```text
> Match tagged yubi
>   IdentitiesOnly yes
>   IdentityFile ~/.ssh/id_ed25519_sk_rk_vbc_yubi
>   IdentityAgent none
>   PreferredAuthentications publickey
> ```
