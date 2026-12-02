<!-- translated-from: docs/guide/CLOUDDRIVE.md sha256:4052dfa4a046 -->

# CloudDrive setup and tuning

This document is for people who mount a cloud drive as a local directory and let Peach scan and play from it. It covers how to add cloud drive directories, how to tune CloudDrive2 caching and reads, and how to have new files on the cloud drive added to the library automatically. For mounts in Docker, see [Docker deployment](../deploy/DOCKER.md#data-and-media). For how paths map in the settings file, see [Path mapping](../deploy/CONFIGURATION.md#path-mapping).

Peach can read and write files on mounted 115, PikPak, Guangya Cloud (光鸭), and OneDrive, and on "Other mounted cloud drive". First use a mount tool such as CloudDrive2 or OpenList, or the system file system, to attach the cloud drive as a local directory, then let Peach scan it. The mount tool handles the platform account, write permissions, and the actual network connection. When a file operation fails, Peach shows the actual error.

Whether cloud drive playback stutters depends almost entirely on CloudDrive2's cache and read settings. When you choose a cloud drive source under "Library" in Settings, "CloudDrive setup help" appears, listing only starting values and where to enter them. This document adds the reasoning, conversions, and troubleshooting.

## Setup steps

1. In CloudDrive2, sign in to the cloud drive, create a mount point, and turn on "Auto mount on startup". For details, see the [CloudDrive official help](https://www.clouddrive2.com/help.html).
2. On Peach's first-run setup page, or under "Library" in Settings, add a folder and choose the actual cloud drive source. For a cloud drive that isn't listed, choose "Other mounted cloud drive". You can add several folders for the same source, but folders can't contain each other.
3. Enter the path:
   - Windows: enter the mounted drive letter path directly, for example `B:\`.
   - macOS, Linux: enter only the directory Peach actually reads, for example `/Volumes/CloudDrive/115`. Peach saves the path configuration the database needs automatically. When an existing directory moves, just change the library directory on that row.
   - Docker: enter only the directory inside the container, for example `/media/115`; you can't enter a host path the container can't reach. You also need to mount the actual directory into the container in Compose; see [Docker deployment](../deploy/DOCKER.md#configuration-file-and-paths).
4. Choose a "Read policy" for the new cloud drive directory: "Normal" or "Data saver" (see the next section). You also choose it for PikPak; which proxy is actually used is configured in the mount tool.
5. Click "Save settings", and Peach reloads the settings. The right side of each folder row shows whether it's online or offline; refresh the page to read it again.
6. Select the scan option and save, and Peach scans all online folders in turn, skipping offline ones. After a cloud drive is mounted again, select the scan option and save once more.

On Windows, Peach and CloudDrive2 must run as the same regular user. A program started with "Run as administrator" may not see drives mounted by the regular user.

When you choose a cloud drive source, the first-run setup page and Settings check whether this computer has CloudDrive2 and the mount driver it needs (WinFsp on Windows, macFUSE on macOS), and show download links if they're missing. A portable CloudDrive2 on the PATH is also detected. "Installed or not" and "mounted or not" are shown separately.

Other rules:

- When a cloud drive is offline, its configuration is still kept. When the drive letter roots or mount points of two folders overlap, the matching row shows an error.
- Saving settings doesn't change the source or path of files already in the library.
- The `peach init` prompts in the terminal can only add local folders. Add cloud drive sources on the first-run setup page or in Settings, or write them directly in the settings file.
- You only need to map video paths in the database to local library directories in the settings file when you reuse another Peach's database; for the syntax, see [Path mapping](../deploy/CONFIGURATION.md#path-mapping). When you only move a library directory, just change that row's directory in Settings.

### Cloud drive writes and known limitations

- Uploading, creating folders, renaming, and moving on Guangya Cloud need CloudDrive2 v1.1.0 or later, app write permission, and an active membership. Deleting and copying aren't available yet; see the [CloudDrive release notes](https://www.clouddrive2.com/download.html). OneDrive and other mounted sources also need the matching write permissions.
- When a 115 mount on Linux rejects the exclusive rename used by "Browse files", Peach confirms and performs move, rename, move to trash, and restore through CloudDrive2. This requires CloudDrive2 v1.1.0 or later, and a CloudDrive2 URL and API token saved in "Downloads → Cloud download", where the token has list, rename, and move permissions. When the token can see the mount point and the paths match on both sides, Peach links them automatically. When the mount paths inside and outside Docker differ, set the cloud path prefix for this library directory in [Detect new files](#have-new-files-on-the-cloud-drive-added-automatically).
- OneDrive account types and access paths vary, so being able to open the website doesn't mean downloads connect directly. Choose the read policy based on the actual path on the machine that runs the mount tool.

Peach's file organizing supports previewing, running, and rolling back by template, and cloud drive sources use the same entry as local directories; see [File organizing](../deploy/OPERATIONS.md#file-organizing). For PikPak, running and rolling back first check the cloud directories through CloudDrive2; for the preparation steps, see [PikPak files](../deploy/OPERATIONS.md#pikpak-files).

## Read policy and video previews

Choose the "Data saver" read policy for mounted directories where reads cost data. Peach doesn't read videos in such a directory automatically: syncing doesn't extract frames or generate previews, and video data is read only during playback. To fill in previews for videos there, confirm it separately when filling in, which uses data from that source; command-line batch jobs must pass `--allow-metered` explicitly. This setting doesn't change CloudDrive2 or OpenList proxies. Existing directories keep their current setting, and you can change them one by one in Settings.

Previews and timeline thumbnails are controlled separately by "Generate previews". When it's off, Peach can still register files, probe ordinary media it's allowed to read, and fetch local NFO and online metadata. Timeline thumbnails are off by default and are generated only after you choose an interval. STRM and ISO aren't included in background probing or frame extraction. STRM reads its HTTP(S) target only during playback, and ISO is handed to an external player.

## Three caches, three settings

CloudDrive2 has three kinds of cache, each set separately; changing one doesn't affect the other two. This is where effort is most easily wasted.

| Name | Uses | Purpose |
| --- | --- | --- |
| Buffer Cache | Memory | How long the blocks being read stay in memory |
| Disk cache | Disk | Stores blocks already read on disk, so the next read comes from disk |
| Folder cache | Disk | Downloads the content of a whole directory in advance |

If you only have hard disk drives, start with on-demand reads only. Turn on folder cache when you watch the same set of files repeatedly.

The cache size shown in your file manager is the logical size, not the disk space actually used.

## Cache limits and cleanup

Set the cache limit and cleanup method in CloudDrive2's "Settings". Choose LRU as the cleanup method, so the least recently used cache is deleted first when space runs low.

**Don't set the limit to 0.** With 0, the cache can grow to hundreds of GB; it can also exceed the limit when one is set, so check the actual usage.

Keep at least 40 GiB free on the system drive. After setting the values:

1. Reopen the settings page and confirm the values were saved.
2. After a while, check how much disk space actually went down. The number on the settings page doesn't always match actual usage, and that's often how overruns go unnoticed.

## Read length and threads

Change the read length and download threads in each cloud drive's own download settings.

- Start with a read length of 256 / 128 KB, which suits scanning, frame extraction, and seeking.
- If high-bitrate videos still buffer, try 512 / 256 KB. If opening speed, seeking, data usage, and playback don't improve, change it back.
- Start download threads at 2 everywhere. For 115, don't exceed the limit the client shows. For PikPak and WebDAV, use 4 only when you have bandwidth to spare and 4 is actually faster.
- Turn on direct links if you can, then play a video to confirm it still plays. For WebDAV, first confirm the server allows direct links. Don't copy 115's connection method to PikPak; configure PikPak with the access method CloudDrive2 currently offers.

Direct links and the proxy are two independent switches. When connections are slow, try both combinations and compare, rather than only checking whether the switch is on.

To see how much data a smaller read length saves, judge by actual data counters, not by scaling the read length.

## Bitrate and speed use different units

Video bitrate is measured in Mbps and download speed in MB/s. They differ by a factor of 8:

    Required MB/s = bitrate in Mbps ÷ 8

For example, an 80 Mbps video needs at least 10 MB/s. Leave headroom: playback counts as normal only when download speed stays above 15 MB/s.

While you watch, pause batch frame extraction first and close playback pages you aren't using. Start with 1–2 videos read by Peach at the same time.

## Where the starting values come from

The capacities and concurrency in "CloudDrive setup help" are estimated from the disk the cache is on and from memory. They're starting values, not measured fastest settings; adjust them based on actual usage and playback.

- A single 115 download's speed varies a lot with time and route, so one speed test can't serve as a baseline.
- The values you currently use are whatever the CloudDrive2 settings page shows.

Direct link and thread options depend on your installed CloudDrive2 version and the server's capabilities; see the [official help](https://www.clouddrive2.com/help.html), [cache docs](https://www.clouddrive2.com/features.html), and [release notes](https://www.clouddrive2.com/download.html).

## Have new files on the cloud drive added automatically

Peach doesn't watch cloud drive directories in real time, because every directory listing is a network request. If you want files newly saved to the cloud drive to appear in Peach right away, have CloudDrive2 notify Peach. Directories and sources come from the library settings; a fixed drive letter isn't required.

This notification (webhook) is a CloudDrive2 membership feature. Leaving it unconfigured doesn't affect other features: register new files on the cloud drive by clicking "Sync new files" in "Manage → Library tools → Scan & fetch".

1. Under "Detect new files" in the "Library" section of Settings, turn on "Import new files automatically" and "Receive CloudDrive2 notifications".
2. In "Cloud path prefixes", map the directory you see in CloudDrive2 to a library directory, for example `/115` to `B:\`.
3. Click "Save settings". The page generates a complete CloudDrive2 configuration with the address, endpoint, and secret already filled in.
4. Click "Copy config", then add an entry in CloudDrive2's "Settings → Webhooks", paste it, and save.

Notes:

- The address in the configuration is the LAN address of the computer running Peach, with the same scheme and port as the app service: the Windows package in LAN mode uses HTTP, and a service with TLS turned on uses HTTPS. Peach accepts notifications only from this computer and private networks; requests from the public internet are ignored.
- The edit box in the Windows version of CloudDrive2 corrupts line breaks when saving, and the list shows "Invalid". To fix this, save the configuration as a `.toml` file in `%LOCALAPPDATA%\CloudDrive.WinUI\webhooks\`, then restart CloudDrive2. "Refresh" on the Webhooks page doesn't reread this folder.
- CloudDrive2 sends notifications through its own proxy settings too, so the proxy must connect directly to LAN addresses.

To verify, put a video on the cloud drive; it should appear in Peach within a few seconds. If it doesn't, look at the status in Settings:

- The "Imported" count doesn't change: the notification didn't reach Peach. Check the address or secret.
- The count changes but the file doesn't appear: the "Cloud path prefixes" don't match.
- The CloudDrive2 list shows it as valid but no notifications are sent at all: first confirm that the CloudDrive2 account has a membership.

If the secret leaks or you want a new one, click "Rotate secret" in the same place, then copy and paste the configuration again.
