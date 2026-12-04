# AdShield PRO — Privacy Policy

**Last updated:** December 4, 2026  
**Applies to:** AdShield PRO 2.5.0 for Microsoft Edge (package version 2026.1127.1831). This policy does not cover the separate Android apps.

## Purpose

AdShield PRO is an independent content-blocking extension based on uBlock Origin Lite. It processes website addresses, network requests and page elements as needed to apply filtering rules and user-selected site preferences. These permissions are not intended for advertising, profiling or selling user information.

## Local information and settings

The extension uses browser storage for filtering preferences, site-specific settings, user filters, imported filter lists, compiled rules, caches and appearance preferences. Content filtering is performed in the browser using browser APIs and packaged filtering resources.

## Optional YouTube playback diagnostics

Playback monitoring is off unless explicitly enabled. While enabled, the extension checks the current YouTube watch page and the video's playback state to measure startup time. It retains up to 300 samples in browser local storage. Each sample contains elapsed time, playback or timeout status, filtering mode, whether experimental filtering was enabled, and a timestamp. The monitor reads the current video's identifier to distinguish navigation, but does not include the identifier or full video URL in saved samples.

The diagnostic implementation sends samples internally to the extension's background process, not to a developer-operated server. Users can disable monitoring, view the results, clear stored samples, or export a CSV file themselves. Disabling monitoring stops new measurements; clearing samples removes the saved measurements.

## External requests and third parties

If users import or update external filter lists, the extension fetches those lists from their configured providers, including referenced list resources. Those providers may receive ordinary request metadata such as IP address and browser headers and handle it under their own privacy policies. External websites and links have their own privacy practices. Microsoft Edge and its extension store may independently process installation, update and usage information under Microsoft's privacy terms.

## Data sharing and retention

The reviewed diagnostic code does not upload playback samples to the developer. Local settings and filter data remain in browser storage until replaced, cleared or removed. The developer does not intend to sell user data or use it for personalized advertising. If users voluntarily contact support or share an exported file, they choose what information to provide; that information is used to respond to their request.

## Your controls

Use the extension settings to manage filters and playback monitoring. Use the diagnostics panel to clear or export samples. Use Microsoft Edge's extension management settings to control website permissions, disable the extension, or uninstall it. Removing the extension normally removes its local extension storage; files you exported separately are under your control.

## Contact and changes

For privacy questions, use the support contact provided in the Microsoft Edge Add-ons listing or the developer's repository: https://github.com/Mayura211/AdShield-PRO-Edge.

This policy will be updated when the extension's data-handling practices change.
