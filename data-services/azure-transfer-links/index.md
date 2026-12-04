---
title: Transfer data with an Azure Storage link
description: Exchange data with external collaborators through an Azure Storage container and a SAS link from IT, using Azure Storage Explorer.
canonical_url: https://docs.vbc.ac.at/data-services/azure-transfer-links/
markdown_url: https://docs.vbc.ac.at/data-services/azure-transfer-links/index.md
last_updated: '2026-12-04'
section: Data services
audience:
- campus-users
tags:
- data-transfer
- cloud
- azure
status: current
---

# Transfer data with an Azure Storage link

To exchange data with people outside the VBC, ask IT for an Azure Storage link, a *shared access signature (SAS) URL*. You and your partner open it in Azure Storage Explorer to upload and download files. Neither of you needs a VBC or Azure account for this.

**Received a link?** Go to [Use a link you received](<#use-a-link-you-received>).

For up to 250 GB and 90 files, [ACOnet FileSender](<https://docs.vbc.ac.at/data-services/aconet-filesender/index.md>) is simpler.

Upstream documentation (external): [Azure Storage Explorer](<https://learn.microsoft.com/azure/storage/storage-explorer/vs-azure-tools-storage-manage-with-storage-explorer>), [Shared access signatures](<https://learn.microsoft.com/azure/storage/common/storage-sas-overview>)

## Request a link

[Open an IT Servicedesk ticket](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>). Say whether data goes to you, to your partner, or both ways, about how much data, and until when you need the link.

The link is one long line, for example:

```text
https://clipstervbc.blob.core.windows.net/transfer?sp=racwl&st=2026-12-01T09:00:00Z&se=2026-12-15T17:00:00Z&spr=https&sv=2026-02-06&sr=c&sig=YOUR_SIGNATURE
```

`sp` lists what the link allows (`r` read, `a` add, `c` create, `w` write, `d` delete, `l` list), and `se` when it expires, in UTC. Storage Explorer shows both before you connect.

> [!WARNING]
>
> **Treat the link like a password**
>
> Anyone who has the link can use it until it expires. Send it only to the people who take part in the transfer. If it reaches the wrong person, tell IT.

Send your partner the link and the address of [Use a link you received](<#use-a-link-you-received>). On campus, you can run Storage Explorer without installing it from [remoteapps.vbc.ac.at](<https://remoteapps.vbc.ac.at/>) (see [Remote apps](<https://docs.vbc.ac.at/campus-services/remote-apps/index.md>)). When the transfer is complete, tell IT in your ticket.

## Use a link you received

Someone at the Vienna BioCenter (VBC) sent you a link to an Azure Storage container. You need the free Azure Storage Explorer, but no VBC or Azure account. Keep the link to yourself: anyone who has it can use it.

### Install Storage Explorer

Download Azure Storage Explorer for Windows, macOS, or Linux from [Microsoft](<https://azure.microsoft.com/products/storage/storage-explorer>) and install it. You can skip the Azure sign-in it offers.

### Connect with the link

1. On the **Get Started** page, select **Attach to a resource**. You can also select the plug icon in the left bar.

   [![Storage Explorer Get Started page with Attach to a resource highlighted](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/get-started.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/get-started.png>)

   Get Started page
2. Select **Blob container or directory**.

   [![Select Resource page of the Connect to Azure Storage dialog with Blob container or directory highlighted](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/select-resource.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/select-resource.png>)

   Select Resource
3. Select **Shared access signature URL (SAS)**, then **Next**.

   [![Select Connection Method page with Shared access signature URL (SAS) selected](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/connection-method.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/connection-method.png>)

   Select Connection Method
4. Enter a **Display name**, for example your project name. Paste the whole link into **Blob container or directory SAS URL** and select **Next**.

   [![Enter Connection Info page with a display name and an example SAS URL](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/connection-info.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/connection-info.png>)

   Enter Connection Info
5. Check **Permissions**: downloading needs `Read` and `List`, uploading needs `Write`. Select **Connect**.

   [![Summary page with the display name, the blob endpoint, the SAS, and the permissions Read, Add, Create, Write, List](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/summary.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/summary.png>)

   Summary

The container opens. To find it again later, go to **Explorer** \> **Emulator &amp; Attached** \> **Storage Accounts** \> **(Attached Containers)** \> **Blob Containers**.

### Download files

1. Select the files and folders. Hold <kbd class="key-control">Ctrl</kbd> (<kbd class="key-command">Cmd</kbd> on macOS) to select several, or use **Select All**.
2. Select **Download** and choose a folder on your computer.

   [![Attached container with a selected file and Download highlighted in the toolbar](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/download.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/download.png>)

   Download a selected file
3. Wait until the **Activities** pane at the bottom reports `Transfer from '…' to '…' complete`.

If the container looks empty, select **Refresh**. If it stays empty, ask the sender whether the data is uploaded yet.

### Upload files

1. Open the container, or the folder you want to upload into.
2. Select **Upload** \> **Upload Files…** or **Upload Directory…** and choose what to upload. Keep **Overwrite option** at `Prompt`.
3. Select **Upload** and wait until the **Activities** pane reports `Transfer of '…' to '…' complete`.

Tell the sender when the upload is complete.

### When you are done

Right-click the container in the Explorer tree and select **Detach**. This removes the link from Storage Explorer.

[![Context menu of an attached container in the Explorer tree with Detach](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/detach.png>)](<https://docs.vbc.ac.at/data-services/assets/azure-transfer-links/detach.png>)

Detach the container

### If something goes wrong

- **`AuthorizationPermissionMismatch`:** the link doesn't allow this action, for example an upload. Ask for a link with the rights you need.
- **`AuthenticationFailed`:** the link has expired or is incomplete. Copy it again in full, or ask for a new one.
- **A transfer stops:** start it again. For an upload, skip the files that are already there.
- **An error in a web browser:** expected. Open the link in Storage Explorer instead.
