# LifePilot Club · Lina and Leo

A static GitHub Pages edition with two browser-local learner profiles:

- **Lina / 123456** — French A1, 30 videos across ten days.
- **Leo / 123456** — English A1, 30 videos across ten days.

Leo’s approved replacement course uses 20 Comprehensible English videos and 10 EnglishSponge videos. An existing browser archives any previous VOA work and restarts the replacement at day 1; the archive is readable in My progress. Profile information and passwords are retained.

Each learner’s day 1 begins at first successful sign-in on that browser. The calendar advances at midnight in **Asia/Shanghai**. Only the current day’s three core videos and optional A2 bonus are shown; completing a day does not reveal tomorrow’s videos. History shows prior scores and answers, not a playable past/future catalog. The course stops after day 10 without repeating the same videos.

Each video confirmation earns 10 points. After all three, a short task in the target language earns 70 points on submission. Drafts earn no task points. Confirmation is self-reported and response submission checks minimum length, not language accuracy. No missed-day punishment has been defined.

The profile page edits display name, login name, native language, biography, interface language, and the password. Password changes require the current password and matching new entries. Passwords are salted PBKDF2-SHA256 hashes, not stored in plaintext. Successful changes invalidate older sessions in other tabs sharing the same browser storage.

**This is a local profile lock, not secure server authentication.** GitHub Pages supplies public static files. Browser-local credentials, enrollment dates and scores do not synchronize across phones or browsers, and the leaderboard is only the scores on that browser. Static code and future video metadata remain publicly inspectable even though the interface shows only today’s videos. A shared backend is required for actual private accounts, shared password changes, trustworthy scoring and a cross-device community leaderboard.

Data uses `lifepilot-club-learners:v2`, separate from the earlier mockup and the personal LifePilot. Sessions use sessionStorage. Clearing website data can remove profiles, changed passwords and progress. An installed iPhone web app may use different storage from Safari; use the installed copy consistently. No personal progress or credentials are included in this repository.

The app shell can load offline after first online installation, but videos and original lesson pages require internet. Add the **community/** address to the iPhone Home Screen for its own LifePilot Club icon.

See [CURATION.md](CURATION.md) for selection rationale and all eighty source links, and [catalog-audit.json](catalog-audit.json) for metadata/media checks. The personal planner at the repository root remains separate.

Each day also has one optional A2 listening video: +20 points, awarded once by self-confirmation. The core day is complete at 100 points whether or not the bonus is done; the total can reach 120. The bonus never unlocks or blocks the written task. Learners should follow the main ideas without needing to understand every word. French bonuses are editorial A2 placements (16–25 minutes); English bonuses are publisher-labelled A2 (10–15 minutes). Adding bonuses preserves existing enrollments, credentials, core video confirmations and answers.
