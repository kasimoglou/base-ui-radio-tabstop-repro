# Base UI RadioGroup: stale tab stop after an outside value change

When a controlled `RadioGroup` value changes from outside the group, Tab still lands on
the previously checked radio instead of the newly checked one.

| Build | Open | Focus after Tab |
| --- | --- | --- |
| `@base-ui/react` 1.9.0 | [StackBlitz](https://stackblitz.com/github/kasimoglou/base-ui-radio-tabstop-repro/tree/main/release) | Day (previously checked) |
| [mui/base-ui#6193](https://github.com/mui/base-ui/pull/6193) | [StackBlitz](https://stackblitz.com/github/kasimoglou/base-ui-radio-tabstop-repro/tree/main/pr) | Month (checked) |

## Steps

1. Click "Select Month from outside". The value becomes `month`.
2. Click "Before", then press Tab.

Expected: focus lands on Month, the checked radio.

The same happens when the group had focus before the change: Tab into the group, Tab
to "Select Month from outside", press Enter, then Shift+Tab back into the group.

Tested in Chrome on macOS with real key presses, against #6193 at `8a8f3c4`.

## Run locally

    cd release   # or pr
    npm install
    npm run dev
