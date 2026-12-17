# Local Home Assistant build

This branch pairs the split chart frontend with the exact Statistics Graph Chart Card revision pinned by the `card` submodule. Run `git submodule update --init` after checkout. The split chart PR remains independent.

In Advanced History, numeric power measurements default to `time_weighted_avg`. Saved entity settings take precedence. Select **Avg** in the entity editor for a sample mean. Energy counters and temperature sensors retain their previous defaults. The weighted option applies to grouped Recorder history. Statistics use Home Assistant's precomputed means.

Run `TZ=Europe/London node --test tests/*.mjs card/tests/*.mjs` and then `python3 scripts/build_dev.py`. The development ZIP contains the integration. Install the matching `card/statistics-graph-chart-card.js` and `card/translations.js` together under `/config/www/advanced-history/`. Use the same versioned module URL in Lovelace and the panel settings, changing the query version when the pinned card changes. Back up the integration and the card before installation. Check the configuration, restart Core and reload the page.

In Manual mode select **Group → Raw (no grouping)** on the graph to keep Recorder samples on a line or step plot. PTS/H is hidden until grouping is re-enabled.
