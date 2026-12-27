# Local Home Assistant build

The card submodule tracks the local branch based on cataseven v2026.12.4.beta3. It uses upstream time weighting, raw gaps, last-state display, editor and translations. The extra code scopes picker preferences to an Advanced History panel, exposes raw in the Manual picker and keeps full Recorder resolution there. Auto source selection remains upstream. Long Recorder ranges can be slow and are limited by retention.

In Advanced History choose **Detail → Manual**. With no saved grouping the panel starts in raw mode. Use Group to override a chart independently. Auto and Fine keep their normal resolution policies. Power and temperature measurements default to Step with gaps enabled. Change the graph type per entity in Graph settings. Power measurements use the native time-weighted average for grouped views. These are local preferences.

Tabs and picker overrides live in the current browser and origin. For a saved collection, start at /advanced-history without a query string. A link to an unrelated set of targets intentionally opens a temporary view.

Run `git submodule update --init`, then `TZ=Europe/London node --test tests/*.mjs card/tests/*.mjs`. The repeated autumn hour is a known beta3 issue with calendar averages. Build with `python3 scripts/build_dev.py`. The ZIP contains the integration. Install the matching card JavaScript and translations together under /config/www/advanced-history/ and refresh cached modules.
