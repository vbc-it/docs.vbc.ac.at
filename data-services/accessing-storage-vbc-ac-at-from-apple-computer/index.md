---
title: Access storage.vbc.ac.at from an Apple computer
description: Connect to storage.vbc.ac.at from macOS using supported file-sharing settings.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/accessing-storage-vbc-ac-at-from-apple-computer/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/accessing-storage-vbc-ac-at-from-apple-computer/index.md
last_updated: '2026-10-14'
section: Data services
audience:
- campus-users
tags:
- access
- storage
- macos
status: current
---

# Access storage.vbc.ac.at from an Apple computer

macOS uses hidden `.DS_Store` files to cache folder metadata. On SMB network shares, this can cause problems. IT recommends disabling `.DS_Store` files on SMB shares.

Run this command in Terminal:

```bash
defaults write com.apple.desktopservices DSDontWriteNetworkStores -bool TRUE
```

Then sign out of your macOS account and sign back in.

For more details, see [Apple support article HT208209](<https://support.apple.com/en-us/HT208209>).
