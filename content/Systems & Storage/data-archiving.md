---
title: Data Archiving
tags:
  - datahording
  - archiving
  - storage
---
> [!info] DEF
> **Data archiving** is moving data you no longer use day-to-day, but still want to keep, onto cheaper long-term storage, organised and verified so it can still be found and opened years later.

## Diagram

![](assets/excalidraw/storage/data-archiving.light.svg)

## Archive vs Backup

| | Backup | Archive |
|---|---|---|
| purpose | recover from loss / mistakes | keep old data long-term |
| data | current, active | old, rarely used |
| original | still on the main drive | often removed from the main drive |
| lifetime | rotated, old backups deleted | kept for years / forever |

> [!warning]
> An archive with only **one copy** is not an archive, it's a future loss. Once the original is deleted, the archive needs its own backups → **3-2-1 rule**.

## The 3-2-1 rule

- **3** copies of the data (original + 2 backups)
- on **2** different types of media (e.g. HDD + cloud, or HDD + tape)
- **1** copy off-site (another house, another city, the cloud)

Modern variant **3-2-1-1-0**: + 1 offline / immutable copy (ransomware can't reach it), + 0 errors when verifying.

## Storage tiers

| Tier | example media | access | cost per TB |
|---|---|---|---|
| **Hot** | SSD, NAS | instant, daily use | high |
| **Warm** | HDD, cheaper cloud tier | occasional | medium |
| **Cold / Archive** | LTO tape, AWS Glacier / Deep Archive, offline HDD | hours to retrieve | lowest |

Data usually moves **down** the tiers as it ages.

## Workflow

1. **Collect** everything into one place
2. **Organise** with a consistent folder structure and names, e.g. `YYYY/YYYY-MM-DD_event/`, so it still makes sense in 10 years
3. **Checksum** every file (SHA-256) so corruption can be detected later
4. **Copy** following 3-2-1
5. **Verify** regularly (at least yearly): re-check the checksums, actually restore a few files, replace drives before they get too old (~5 years for HDDs)

```bash
# create checksums for a folder
find archive/ -type f -exec sha256sum {} + > archive.sha256

# verify later
sha256sum -c archive.sha256 --quiet

# mirror to a second drive
rsync -avh --progress archive/ /mnt/backup/archive/
```

## Formats that age well

- documents → **PDF/A**, plain text, Markdown
- images → original files (RAW / JPEG / PNG), TIFF
- video → MKV / MP4
- data → CSV, JSON, Parquet, SQLite
- bundles → `.tar` / `.zip` (avoid exotic or proprietary formats)

> [!tip]
> Prefer open, widely used formats and file systems. A file you can't open in 15 years is as lost as a deleted one.

## Tools

- **rsync / rclone** → copy and sync (rclone for cloud storage)
- **restic / borg** → deduplicated, encrypted, versioned backups
- **snapraid / ZFS** → bit-rot detection and repair on local disks
