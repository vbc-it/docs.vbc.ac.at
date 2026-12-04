---
title: Use Azure Storage Explorer
description: Browse your group's Azure archive, upload folders, and download files that are not archived yet with Azure Storage Explorer.
canonical_url: https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/
markdown_url: https://docs.vbc.ac.at/data-services/use-azure-storage-explorer/index.md
last_updated: '2026-12-03'
section: Data services
audience:
- data-stewards
tags:
- data-transfer
- storage
- cloud
- azure
- installation
status: current
---

# Use Azure Storage Explorer

Azure Storage Explorer is Microsoft's desktop application for Azure Storage. Use it to browse your group's [Azure archive](<https://docs.vbc.ac.at/data-services/azure-archive/index.md>), upload smaller folders, and download files that are still online. For terabytes of data, use [AzCopy on CBE.next](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>).

To exchange data with external collaborators through a link from IT, see [Transfer data with an Azure Storage link](<https://docs.vbc.ac.at/data-services/azure-transfer-links/index.md>).

## Open Storage Explorer

- **On your own computer:** download Storage Explorer for Windows, macOS, or Linux from [Microsoft](<https://azure.microsoft.com/products/storage/storage-explorer>) and install it.
- **Without installing anything:** sign in at [remoteapps.vbc.ac.at](<https://remoteapps.vbc.ac.at/>) and start **Azure Storage Explorer**. See [Remote apps](<https://docs.vbc.ac.at/campus-services/remote-apps/index.md>).

## Sign in

1. On the **Get Started** page, select **Sign in with Azure**. If the page isn't open, select **Account Management** (the person icon in the left bar), then **Sign in with Azure** at the bottom of the panel.
2. Under **Which Azure environment will you use to sign in?**, keep **Azure** and select **Next**. Storage Explorer opens a sign-in page in your web browser.
3. Sign in with your institute account, then return to Storage Explorer.
4. **Account Management** lists your account and its subscriptions. Make sure your institute's subscription is selected, for example **IMBA**, **IMP**, **GMI**, or **VBCF**, and select **Open Explorer**.

[![Storage Explorer Get Started page with the Sign in with Azure option and the left bar with the Explorer and Account Management icons](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/sign-in-get-started.png>)](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/sign-in-get-started.png>)

Storage Explorer Get Started page with the Sign in with Azure option and the left bar with the Explorer and Account Management icons

[![Select Azure Environment dialog with Azure selected](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/sign-in-environment.png>)](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/sign-in-environment.png>)

Select Azure Environment dialog with Azure selected

## Find your group's archive

In **Explorer** (the top icon in the left bar), open your institute's subscription \> **Storage Accounts** \> your group's storage account (for example `<group>vbc`) \> **Blob Containers** \> `<group>archive`. Ignore other containers such as `$logs`.

The archive's files and folders open in the main pane, with **Upload** and **Download** in the toolbar above. The **Access Tier** column shows whether a file is still online (`Hot`, `Cool`) or archived (`Archive`).

If you don't see your group's storage account, you may be missing the read permission that Storage Explorer needs. [Open an IT Servicedesk ticket](<https://docs.vbc.ac.at/support/it-servicedesk/index.md>) and ask for access to your group's archive.

## Upload a folder

Upload only final data, and give each dataset its own folder: archived files can't be renamed or moved. See [Plan before you upload](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#plan-before-you-upload>).

1. Select the archive container. To upload into an existing folder, open that folder first.
2. Select **Upload** \> **Upload Directory…**.
3. In **Upload Directory**, select **…** next to **Selected folder** and choose the folder on your computer. Keep the other settings:

   | Setting | Value |
   | --- | --- |
   | **Blob type** | `Block Blob` |
   | **Target access tier** | `Default`, so that files move to the archive tier [on the usual schedule](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#how-your-data-moves-to-the-archive-tier>) |
   | **Destination directory** | `/`. Storage Explorer creates a folder with the name of the folder you selected. |
   | **Overwrite option** | `Prompt` |
   | 4\. Select **Upload**. The **Activities** pane at the bottom shows the progress. `Transfer of '…' to '…' complete: … items transferred` means all files have arrived. |  |

[![Upload menu in the toolbar of an archive container with Upload Directory and Upload Files](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/upload-menu.png>)](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/upload-menu.png>)

Upload menu in the toolbar of an archive container with Upload Directory and Upload Files

[![Upload Directory dialog with a selected folder, blob type Block Blob, target access tier Default, destination directory slash, and overwrite option Prompt](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/upload-directory.png>)](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/upload-directory.png>)

Upload Directory dialog with a selected folder, blob type Block Blob, target access tier Default, destination directory slash, and overwrite option Prompt

[![Archive container with the uploaded folder and a completed transfer in the Activities pane](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/upload-complete.png>)](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/upload-complete.png>)

Archive container with the uploaded folder and a completed transfer in the Activities pane

New files show the access tier `Hot (inferred)`, the storage account's default.

> [!TIP]
>
> **Archive URL for AzCopy**
>
> Select the archive container in **Explorer**: the **Properties** pane at the bottom left shows its **URL**, for example `https://<group>vbc.blob.core.windows.net/<group>archive`. [AzCopy](<https://docs.vbc.ac.at/data-services/use-azcopy-on-cbe/index.md>) needs this URL.

## Download files

1. Select the files or folders, select **Download**, and choose a folder on your computer.
2. Wait until the **Activities** pane reports `Transfer from '…' to '…' complete`.

This works only for files in the `Hot` or `Cool` tier. For a file in the `Archive` tier, the download fails with `failed: 0 items transferred, 1 item failed`; IT must [restore it](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#restore-archived-data>) first. The **Access Tier Last Modified** column shows when a file moved to its current tier.

## What not to do

- **Don't rename or move files.** Azure Blob storage can't rename files, and archived files can't be copied until they are restored.
- **Don't delete files you may still need.** Deleting archived files early costs extra, and deleted files are still billed as previous versions for a while. See [Costs](<https://docs.vbc.ac.at/data-services/azure-archive/index.md#costs>).
- **Don't change the access tier yourself.** Storage Explorer offers **Change Access Tier…** for archived files, but the automatic schedule moves them straight back, and you pay for the restore twice. Ask IT to restore files instead.

[![Context menu of an archived file with Clone and Rehydrate and Change Access Tier](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/archived-file-menu.png>)](<https://docs.vbc.ac.at/data-services/assets/use-azure-storage-explorer/archived-file-menu.png>)

Context menu of an archived file with Clone and Rehydrate and Change Access Tier
