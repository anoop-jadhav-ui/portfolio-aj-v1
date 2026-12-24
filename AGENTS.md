# Agent instructions

## Profile fallback maintenance

- `src/data/testData.json` supplies development data and the production fallback
  when the Firebase profile cannot be loaded.
- Periodically remind the user to keep this snapshot aligned with Firebase,
  especially when working on profile content or Firebase integration. Check the
  last refresh date in the README's **Profile data** section and ask whether the
  live profile has changed and the fallback should be refreshed.
- Do not repeat this reminder in the same conversation once the user has
  addressed it, or interrupt unrelated tasks just to ask.
- When the user approves a refresh, copy only the public profile fields used by
  the app, preserve the `ProfileData` structure, and update the README's refresh
  date. Do not copy credentials or modify Firebase as part of a fallback refresh.
