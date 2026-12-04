# AdShield PRO — Privacy Policy

**Last updated:** December 5, 2026  
**Applies to:** AdShield PRO 2.5.1 for Microsoft Edge, package version 2026.1205.1, and the earlier 2.5.0 package 2026.1127.1831. This policy does not cover the separate Android application.

## Purpose and local processing

AdShield PRO is an independent content-blocking extension based on uBlock Origin Lite. Its filtering functions process website addresses, network requests, page elements and site-specific preferences in the browser. Website access is used for content blocking, filtering and user-requested tools.

The extension uses local and session storage for filtering preferences, site-specific settings, custom filters, imported filter lists, compiled rules, caches, appearance preferences and diagnostic settings. Enterprise-managed settings may also be supplied through the browser's managed storage.

## Optional YouTube playback diagnostics

The playback monitor is off by default. When enabled, it reads the current YouTube watch-page video identifier and playback state to distinguish navigation and measure startup time. The identifier and full video URL are not included in saved playback samples.

The monitor sends its measurements internally to the extension background process. Up to 300 samples are retained locally. Each contains elapsed time in milliseconds, playback or timeout status, filtering mode, whether experimental filtering was enabled, and a timestamp. The reviewed monitor contains no developer-server upload function.

Users can turn monitoring off, inspect results, clear samples, or export a CSV file. Turning the monitor off stops new measurements but does not erase saved samples. Clearing samples deletes the stored measurements. Exported files are controlled by the user.

## External requests and reports

Imported filter lists may be fetched and automatically refreshed while enabled, including referenced resources within those lists. Filter providers may receive ordinary request metadata, such as IP address and browser headers. Their privacy policies govern their handling of that information.

If a user chooses the upstream filter-issue reporting or issue-search feature, the extension opens GitHub. A report may include the selected website URL, issue category and troubleshooting configuration; an issue search may include the website hostname. Users should review the information before proceeding with a report. GitHub and other external websites have their own privacy policies.

Microsoft Edge and Microsoft Edge Add-ons independently handle extension installation, updates and other browser/store services under Microsoft's privacy terms.

## Data use, sharing and retention

The developer does not sell personal information or use extension data for personalized advertising. No developer-operated telemetry endpoint was identified in the reviewed AdShield diagnostic code. The extension's locally stored settings and filter data are kept until replaced, cleared or removed. Playback samples are subject to the 300-sample limit described above.

If users voluntarily contact support or share a diagnostic export, they choose what information to send; that information is used to respond to their request. Public issue trackers may make submitted information publicly visible.

## Your controls

Use the extension settings to manage filters, permissions and playback monitoring. Disable imported lists to stop their scheduled updates. Use the diagnostics panel to clear or export samples. Use Microsoft Edge extension management to control website access, disable or uninstall the extension. Uninstalling normally removes local extension storage; separately exported files remain under the user's control.

## Contact and policy changes

For privacy questions, contact the developer using the support contact in the Microsoft Edge Add-ons listing or the project repository: https://github.com/Mayura211/AdShield-PRO-Edge.

This policy will be updated when the extension's data-handling practices change.
