---
title: Printing
description: Use campus printing services and configure printer access on supported devices.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/campus-services/printing/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/campus-services/printing/index.md
last_updated: '2026-06-19'
section: Campus services
audience:
- campus-users
tags:
- configuration
- software
- windows
status: current
---

# Printing

The Print Follow-Me system is available for all VBC users. Institute printers are connected to a central print server, and you can release print jobs directly at any printer with your access card.

## macOS and Windows

On Windows and Mac computers, the default printer queue `PrintFollowMe` is already configured and ready to use.

### Linux

#### Ubuntu

Open **Additional Printer Settings** in the printer settings window:

[![Ubuntu Additional Printer Settings window with configuration options](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/assets/printing/printer-settings.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/assets/printing/printer-settings.png>)

Ubuntu Additional Printer Settings window for configuring network printers

Select the green **Add** icon to add a printer.

[![Add printer dialog with green add icon and LPD/LPR network printer option](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/assets/printing/add-printer.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/assets/printing/add-printer.png>)

Add printer dialog with green add icon and the LPD/LPR network printer option

Select **Network Printer** \> **LPD/LPR Host or Printer** and use the following information:

- **Host**: uniflow-vbc-1.vbc.ac.at
- **Queue**: PrintFollowMe

Choose **Generic** \> **PCL-6** (Generic PCL 6 Printer wide margin) and specify a name and description for the printer.

[![Generic PCL 6 Printer driver selection in printer setup dialog](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/assets/printing/printer-driver.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/campus-services/assets/printing/printer-driver.png>)

Generic PCL 6 Printer driver selection in the printer setup dialog

### Command line

To configure printing on Linux, install the CUPS packages as `root`. For Fedora or CentOS, run:

```bash
yum install cups && systemctl start cups
```

Add the printer to your system with:

```bash
lpadmin -p PrintFollowMe -v lpd://uniflow-vbc-1.vbc.ac.at/PrintFollowMe -E -U <user.name>
```
