# iOS customer experience release checklist

Apply at project creation and before every update. Record evidence by version and build. Keep outstanding checks open.

- [ ] Verify the release source commit, bundle ID, App Store ID, minimum OS, support destination, privacy labels and previous rating history. Search for existing StoreKit requests and remove duplicate triggers.
- [ ] Walk through first launch with no data, denied permissions, no network and large text. Make the first useful action visible. Explain limits before work can be lost. Provide retry and cancellation.
- [ ] Test free, exhausted, paid, pending, cancelled, refunded, restored and offline flows where applicable. Use StoreKit localized prices, clear one-time terms, visible Restore Purchases, a working close action and accurate feedback. Test restore on a fresh installation. For paid downloads verify redownload under the purchasing Apple account.
- [ ] Upgrade a populated previous version in place. Compare saved content, allowance, prior unlocks and exports before and after. Never couple rating storage to customer data. Verify optional storage failure cannot block work.
- [ ] Select a repeated, completed core task. Defer until idle and foreground. Suppress on input, errors, cancellation, onboarding, paywalls, transactions and active work. Use StoreKit only. Never ask about satisfaction first, filter by sentiment, reward, or redirect automatically. Persist a version guard and cooldown before requesting. Never infer display, rating or review from a request.
- [ ] Provide accessible Rate This App and Contact Support links independent of purchase and rating eligibility. Verify correct app, destination and fallback on device. Test VoiceOver, small screens and dark mode.
- [ ] Run unit tests and iOS builds. Exercise native prompt in a development build. TestFlight does not display the live prompt. Check suppressed behavior and links separately. Record results and resolve failures.
- [ ] Measure App Store page views, downloads, paid units, proceeds and retention by comparable period and territory. Distinguish opt-in data and missing values. Define local counts for first success, repeat use, paywall views, purchase attempts and outcomes, restores, support opens and request attempts. Review consent and privacy disclosures before transmitting any data. Never include content, filenames, signatures, audio, identifiers or typed values.
- [ ] Add the app to Portfolio_Reviews.csv. Check all countries and versions. For new reviews record issue, priority, draft, status and follow-up. Escalate lost data and purchase failures immediately. Draft in the customer's language, avoid personal details, verify fixes before mentioning them and obtain authorization before posting.
- [ ] Keep existing ratings, prices and product IDs. Record existing submission authorization. Verify the signed build matches the tested commit, attach required purchases, check review notes, screenshots, support and privacy links, confirm automatic release and record the submission ID. Keep one monitor per outstanding review.
- [ ] Record regression evidence by device, OS and build. Exercise a small and large screen, offline restart and real hardware for hardware-dependent behavior. Retain logs, fix failures and rerun each failed case plus the full affected suite.
- [ ] Verify public storefront and product availability after approval. Add the verified listing to existing distribution and review trackers. Compare impressions, page conversion, downloads, unlocks and proceeds by campaign at 7 and 30 days against the previous comparable period. Record the next experiment without duplicating outreach.

Apple references

- https://developer.apple.com/documentation/storekit/requesting-app-store-reviews
- https://developer.apple.com/app-store/review/guidelines/#customer-reviews
- https://developer.apple.com/app-store/ratings-and-reviews/
