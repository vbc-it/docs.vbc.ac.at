---
title: Permissions on group folders
description: Understand the five permission groups of a group folder, how permissions are inherited, why access is granted to groups, and how group admins change permissions.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-permissions/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-permissions/index.md
last_updated: '2026-10-14'
section: Data services
audience:
- campus-users
tags:
- storage
- identity-access
- reference
status: current
---

# Permissions on group folders

Permissions decide who can see, read, change, or delete the files in a folder on the campus storage. IT sets them up once for each group folder and passes them on to everything below it. This page explains the concept, so that you know why you can open a folder, why you cannot, and what to do when you need a change.

## Basic terms

- **Access control list (ACL):** The list of permissions that is stored with a folder or a file.
- **Access control entry (ACE):** One line of that list. It says who (a user or a group), what is allowed or denied (for example read or write), and where the entry applies (this folder, its subfolders, its files).
- **Inheritance:** A new subfolder or file receives the entries of the folder it is created in. You do not set permissions again for each subfolder.

## The five permission groups

Access to a group folder is granted through five groups, one for each level of access. Every group folder has all five of them. The group names follow the pattern `perm.fso.[folder].[role]`, where `[folder]` is the name of the group folder. For the group folder `example-lab`, the read and write group is `perm.fso.example-lab.rw`.

| Role | Group name ends with | What members can do |
| --- | --- | --- |
| Full control | `.full` | Read, write, and delete files, and change permissions. |
| Read and write | `.rw` | Read, create, change, and delete files and folders. |
| Read and list | `.rx` | Open and read files and browse the folders, but not change anything. |
| Traverse | `.traverse` | Pass through the folder to reach a subfolder, without seeing what else is in it. |
| Deny | `.deny` | Blocked, even if the person is a member of another group that has access. |

You do not get these permissions directly on your account. Your membership in the groups decides what you can do. To change your access or the access of someone in your group, [request the change at the IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>).

## How permissions are inherited

The five groups are set on the top level of the group folder. Every subfolder and file below inherits them. A folder that you create under `example-lab/lab` is immediately accessible to the same people as the folder around it.

```text
example-lab                      <- permissions are set here (perm.fso.example-lab.*)
|-- lab                          <- inherited
|   `-- projects                 <- inherited
`-- user
    `-- claudia.clipster         <- inherited
```

### Do not break the inheritance

A subfolder can be made independent of the folder above it. This is called breaking the inheritance. The folder then no longer takes over the permissions of its parent, and later changes of the group memberships do not reach it.

> [!WARNING]
>
> **Breaking the inheritance is not recommended**
>
> Do not break the inheritance and do not add permissions for single accounts to subfolders. An exception applies only to that subfolder, and it has to be maintained by hand. When people join or leave the group, exceptions are easily forgotten, and nobody sees any more who has access. Folders with broken inheritance also make later changes of permissions slower and more error-prone.

If a subfolder needs a different circle of people, for example because it holds restricted data, contact the [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>) first. IT can suggest a solution that keeps the permissions maintainable.

## Why permissions are granted to groups

Individual user accounts should not appear in the permissions of a folder. Use the groups instead, for these reasons:

- **One change in one place.** When someone joins or leaves, IT changes one group membership. The permissions of the folders stay untouched.
- **Changes are slow on large folders.** A change of permissions on a folder tree has to be written to every file and folder below it. For a tree with millions of files, this can take hours, because roughly 100 files and folders are processed per second.
- **No leftovers.** When an account is deleted, entries for it stay in the permissions of the folders as unresolved entries. Group memberships are removed with the account.
- **Clear picture.** The member list of five groups shows who has access to a group folder. Entries for individual accounts spread over thousands of subfolders do not.

## Check and change permissions

Windows Explorer shows the complete permissions of the storage and is the right tool to change them. Members of the `.full` group of a group folder, usually the group admins, can change the permissions of folders inside it.

> [!WARNING]
>
> **chmod and chown have no effect**
>
> The storage silently ignores `chmod` and `chown` on CBE.next or another Linux system. It cannot tell from such a call which of its permissions should change, so it changes none of them. The permission bits that `ls -l` shows are often `rwxrwxrwx`. The storage follows the principle that a folder must not look more secure than it is. The real access is decided each time you access a file, against the full permissions of the storage, and it is granted only if those allow it. A folder with `rwxrwxrwx` can therefore still be inaccessible to you. Check and change permissions in Windows Explorer.

To see who has access to a folder:

1. Open the folder's parent in Windows Explorer, right-click the folder, and select **Properties**.
2. Open the **Security** tab and select **Advanced**.
3. Look at the **Principal** column for the groups and users, and at the **Inherited from** column for where each entry comes from.

Open the storage with the path `\\storage.vbc.ac.at\groups\[group]`. See [Storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>) for all paths.

A change on a folder with many files runs for a long time. Change permissions only on the folder that needs the change, not on a higher folder.

### If your group has no Windows computer

You do not need to own a Windows computer. Use Windows Explorer in [Remote Apps](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/remote-apps/index.md>) from any computer, for example a Mac:

1. Open [remoteapps.vbc.ac.at](<https://remoteapps.vbc.ac.at/>) in your browser and sign in with your institute credentials.
2. Start **Windows Explorer**.
3. Enter the path `\\storage.vbc.ac.at\groups\[group]` in the address bar.

Private computers that you connect to the campus network get only guest internet access and cannot open the storage directly. Remote Apps works from these computers as well.

## Related

- [Group folder structure](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/group-folder-structure/index.md>): The usual folders in a group folder.
- [Remote Apps](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/remote-apps/index.md>): Use Windows applications, including Windows Explorer, in your browser.
- [Storage](<https://vbc-it.github.io/docs.vbc.ac.at/data-services/storage/index.md>): Storage locations and access paths.
- [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>): Request a change of access.
