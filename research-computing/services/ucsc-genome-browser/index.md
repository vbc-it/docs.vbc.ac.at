---
title: UCSC Genome Browser
description: Use the central UCSC Genome Browser and locally mirrored genomes.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/ucsc-genome-browser/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/research-computing/services/ucsc-genome-browser/index.md
last_updated: '2026-10-13'
section: Research computing
audience:
- hpc-users
status: current
---

# UCSC Genome Browser

The IT Department provides a central UCSC Genome Browser at [https://ucsc.vbc.ac.at](<https://ucsc.vbc.ac.at>).

The server is available only on the intranet. Use a VPN connection to access it from outside the campus.

## Updates

The genome browser, including genomes and annotations, is updated at regular intervals, usually about every six months.

The service is typically unavailable for a weekend during updates. IT announces planned downtime in advance.

## Genomes

A set of genomes is mirrored locally on VBC servers. All other genomes are retrieved from public UCSC servers on demand, which is substantially slower than using mirrored genomes.

If you need a new genome installed locally, open a support ticket.

| Species | Locally mirrored genomes |
| --- | --- |
| Human | `hg38`, `hg19` |
| *M. musculus* | `mm10`, `mm9` |
| *G. gallus* | `galGal6` |
| *X. tropicalis* | `xenTro9` |
| *D. rerio* | `danRer11`, `danRer10` |
| *D. melanogaster* | `dm6`, `dm3` |
| *C. elegans* | `ce11`, `ce10` |
| *S. cerevisiae* | `sacCer3` |

## Track hubs

To add your tracks to the UCSC Genome Browser, use the central track hub server. The data directory is mounted on the CBE.next login nodes at `/appdata/vbc-static-intern/`. It is not available in batch jobs.

Open a support ticket if your group needs access.

## BLAT servers

IT provides a central server solution for BLAT functionality in UCSC tracks. Open a support ticket if you need your own BLAT server.

## Related pages

- [Network access and VPN](<https://vbc-it.github.io/docs.vbc.ac.at/getting-started/network-access-and-vpn/index.md>)
- [IT Servicedesk](<https://vbc-it.github.io/docs.vbc.ac.at/support/it-servicedesk/index.md>)
