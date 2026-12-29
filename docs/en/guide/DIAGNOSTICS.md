<!-- translated-from: docs/guide/DIAGNOSTICS.md sha256:83d05562ae6a -->

# Diagnostics and data sharing

This document is for people who use Peach. It covers how to collect evidence for a problem, what a diagnostics report contains, what Peach sends by default, what optional telemetry shares and how to turn it off, and which records stay on your computer. For steps when the page won't open, the settings file has errors, or you need to export a diagnostics report, see [Troubleshooting](TROUBLESHOOTING.md). For the report format and how reporting is implemented, see [Diagnostics internals](../dev/DIAGNOSTICS_INTERNALS.md).

| Information | Default | Where it goes | Where to turn it off |
| --- | --- | --- | --- |
| Diagnostics report (ZIP) | Created only when you export it | Stays on your computer; you decide who gets it | Don't export it |
| Version stats and error reports | On | Sentry | Maintenance → Data and privacy → Basic diagnostics |
| Optional telemetry: collection and preference study, public metadata contributions | Off | A separate Sentry project | Maintenance → Data and privacy → Optional telemetry |

All settings paths below start from **Preferences → Settings**.

## Feedback

There is no in-app feedback form. When something goes wrong, export a diagnostics report: see [Troubleshooting](TROUBLESHOOTING.md).

### When collection processing fails

First, retry the failed items on the Diagnostics page. If the problem persists, follow [Export a diagnostics report](TROUBLESHOOTING.md#export-a-diagnostics-report) to get a ZIP and include it with your feedback. One ZIP is enough.

## What a diagnostics report contains

A diagnostics report is a redacted ZIP that helps locate a problem. It is created only when you export it, and it stays on your computer.

It includes:

- Peach version, distribution type, a system and hardware overview, and free space on the data drive.
- System check results: database, migrations, configuration, access protection, ports, media tools, and mount status.
- The tail of the tray, service, startup, update, tunnel, and error logs, plus the most recent startup diagnostics.
- Collection processing status, recent failed items, cover processing results, and connection status for each source.
- If you download it from the Diagnostics page: the current browser's version, language, time zone, screen, and playback capabilities.

It doesn't include:

- The database, settings file, certificate private keys, sign-in cookies, accounts, or credentials.
- Media files, media names, full media addresses, or a list of your collection.
- URL query strings. URLs, local paths, IP addresses, email addresses, and common credential fields in logs are replaced.

Before you send a report, open it and check it anyway. Remove anything you don't want to share.

## Version stats and error reports

The installer, first-time setup, and the settings page all have a single option, **Send version stats and error reports (recommended)**. It is selected by default and controls both version stats and error reports.

- To turn it off, clear it in **Maintenance → Data and privacy → Basic diagnostics**. The change takes effect immediately without a restart, and events not yet sent are discarded.
- A silent install keeps your existing choice.
- The choice is saved locally in `state/remote-reporting.json`. Without this file, both are on by default. A saved "off" choice stays in effect. If the file is damaged or only one of the two is on, nothing is sent.
- If you built Peach yourself and no receiving service is configured, the settings page tells you nothing will be sent. You can still save the choice.

What is sent:

| Category | Content |
| --- | --- |
| Version stats | Peach version, distribution type (Windows app, macOS app, Docker, wheel, or source), OS type and version, CPU architecture and logical core count, memory tier, Python version, runtime environment, public build commit, and a random technical ID. At most one per computer per UTC day |
| Program errors | The stage that failed, the exception type chain, file names, function names, and line numbers in Peach code, and the error code |
| Server 5xx errors | Also the request method, route template, and error number |
| Media tool errors | Also the exit code and failure category, for example a missing AV1 decoder, damaged media, a read/write error, permissions, or insufficient disk space |
| Browser errors | Exception type, line and column in the Peach script, browser brand and major version, and OS family |

Not sent: error message text, variable values, source code snippets, user directories, file names and paths, media names, URLs and query parameters, request bodies, sign-in credentials, raw tool output, or anything about your collection, storage usage, or playback activity.

- Normal cancellations, a source not finding something or being temporarily unavailable, rejected requests (4xx), task conflicts, and ordinary warnings are not sent.
- Environment problems such as disks, locks, missing or damaged media, permissions, insufficient space, and timeouts are only counted. Their details are not sent.
- Each computer uploads details for the same failure only once; after that, only counts are summarized. The number of uploads per day is capped.
- The random technical ID is used only to group events from the same computer. Turning reporting off deletes the local ID; turning it on again creates a new one.
- Data goes to Sentry's hosted service, which sees the connecting IP address.

On the settings page, you can expand the full list of fields and rules. The page also shows the date of the most recent send.

## Optional telemetry

Optional telemetry is off by default. In **Maintenance → Data and privacy → Optional telemetry**, turn on **Send optional telemetry**, review what will be sent, and then choose **Agree and enable**. One confirmation covers all three items: feature usage statistics, the collection and preference study, and public metadata contributions.

- Upgrades keep your existing consent. If an installation consented to only some of the items, it shows the current status, and you can review the full scope and turn on the rest.
- Turning it off stops uploads for all three items and deletes feature statistics on this computer that haven't been sent yet.
- Data that was already sent can't be withdrawn with the local switch.

### Collection and preference study

Before you turn it on, the study preview on the settings page lists the actual fields, content, counts, and raw and compressed sizes. The preview doesn't send anything or turn on uploads. If the content is large, you can copy or download the complete local JSON.

After you agree, each computer sends at most one latest snapshot per UTC week. It contains:

- One entry for each video that has a code. If you have a rating, like, dislike, watched mark, watch-later mark, play count, watched percentage, or manual tags for it, those are included; videos without feedback send only the code. Entries without a code are not listed individually.
- Grouped statistics for performers, creators, labels, series, manual tags, release era, and duration, all totaled on your computer before sending.
- Collection size: the number of files, the number of files and videos with a code, and the number of entries without a code.
- Storage: data and cache usage, growth, and cache cleanup over the last 7 and 30 days, plus the number of days with playback.

Not sent: accounts, machine fingerprints, the diagnostics ID, file names, paths, media, URLs, search terms, item-by-item browsing or viewing history, or notes you wrote.

- The study uses another random ID, unrelated to the diagnostics ID. It changes when you turn the study on again.
- Removing direct identifiers doesn't make the data impossible to identify: the combination of videos, ratings, and preferences could still be matched against other data to identify the source. Sentry also sees the connecting IP address.
- If the raw data exceeds 100 MiB or the compressed data exceeds 18 MiB, the whole snapshot is skipped. Truncated data is never sent.
- While the study is on, Peach sends at most one participation status per UTC day, containing only the random study ID, the status, the version, and the date. When you turn it off, Peach sends one opt-out notice with the same content. It is attempted only once and contains no collection, preference, or storage data.

### Public metadata contributions

When this is on, Peach sends video metadata as material for maintainers to review, along with the weekly snapshot: the original text, source IDs, field sources, controlled manual tags, tag mappings, public cover URLs and manual crops, source status, and timings. Images and videos are not uploaded. The local preview is the authoritative list of fields.

The name menu on a person's page has **Contribute a Chinese name**: choose a Japanese stage name the source already has, enter the Chinese name, and submit. A public reference link is optional. Submissions are first saved on your computer and are sent with the weekly snapshot only after you turn on optional telemetry. Changing the display name or adding a personal alias takes effect only on your computer and doesn't become a public translation.

Maintainers review the submitted metadata item by item, and the accepted parts are distributed to all users in later releases. See [Bundled seed data](../dev/SEED.md). Turning sharing off doesn't withdraw data that was already received.

## What stays on your computer

The following records exist only on the computer running Peach. They are not sent with telemetry and are not stored in the database.

| Location | Content |
| --- | --- |
| `logs` in the data directory | Error logs `errors-*.log`, crash logs `crash-*.log`, and other runtime logs. How long they are kept follows **Maintenance → Backups and retention → Retention**, about six months by default. If the data directory isn't writable, `Peach/logs` under the system temp directory is used |
| `state/remote-reporting.json` | Your choice for version stats and error reports, and the random technical ID |
| `state/remote-reporting-frequency.json` | Count summaries for repeated failures, waiting to be sent together |
| `state/remote-reporting-delivery.json` | The result of the most recent send, without the content that was sent |
| `state/library-sharing-attempt.json`, `state/research-participation.json` | Send results for study snapshots and participation status |
| `state/capacity-history.json` | Up to 90 days of storage values, cache cleanup amounts, and dates with playback, with no paths or videos |

Detailed records of browser errors, the browser environment, and playback failures are written only to local logs and are not included in remote reporting. Browsers on the computer running Peach (including the first-time setup page and the sign-in page) can write these records directly; other devices must sign in first.
