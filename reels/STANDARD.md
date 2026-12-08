# Instagram reel standard — Market Intelligence (twice a day: 06:00 and 18:00 Paris)

Approved by Matthieu on 5 December 2026. Follow it with discipline: same layout, same timing, same writing rules every day.
Champion Mindset (2×/week) and Bitcoin Management (2×/week) use the same frame with the series template below.

## Brand frame (all series)
- 1080 × 1920, black background, champagne gold #C8AB73, white text. Fonts: Poppins (text), Lora italic (Mindset quotes only).
- Top centre: the B-king emblem with its own gold ring only (no extra ring). No "Kingfoundry" or other name on the reel for now.
- Series name under the emblem in bold spaced gold capitals (60 px) with a soft glow, short gold line below. Hook in bold 72 px (set by Matthieu on 8 December 2026, all series).
- Footer, same place every time: "Educational content. Not investment advice."
- No text in the zones Instagram covers (top ~200 px, right column above the caption, bottom ~380 px).

## Market Intelligence layout
- Picture band under the series name: one picture from the app's learning library (`kit/pics/`), chosen by topic, subject on the right, slow zoom.
- Hook on the dark side of the picture (left by default, right when the subject is on the left; see `kit/pics.json`), with the date above it (posting day, e.g. "SUN 6 DEC 2026"). Max 3 lines.
- Below the picture: "WHAT HAPPENED" and "WHY IT MATTERS" (bold gold with a gold bar), each followed by its text.
- Last beat: one question, "Answer in the comments".

## Timing (13 s, loops)
Frame 1: hook + "What happened" visible immediately (no empty intro: 75% skip rate on the first two reels with a 2-second hook-only opening) · 2.5 s "Why it matters" appears · 9–13 s question (4 s to read it), then back to the hook. No audio in the file: Matthieu adds a trending track in Instagram.

## Writing rules
- Plain English for non-native speakers and non-experts. Sentences of about 12 words or fewer. Everyday words.
- No jargon (no "leverage", "liquidation", "forced sellers", "drawdown", "ETF flows" etc.). If a technical idea is needed, say it plainly ("traders who used borrowed money had to sell").
- One story per reel: the most important Bitcoin news of the last 24–36 hours for a long-term individual holder.
- Facts only, verified in at least one reliable source. A reported price level may be stated as news ("Bitcoin falls under $42,000"). Never a forecast, price target, chart reading, buy/sell call or product recommendation. Bitcoin only: no other coins.
- Hook: a viral hook (see "Viral hook" below). No clickbait that the facts do not support.
- "Why it matters": what it means for someone with a long-term plan, in general terms, never personal advice.
- Question: simple yes/no or short-answer question linked to the topic.

## Viral hook (all series; set by Matthieu on 8 December 2026)
The line next to the picture must make a non-follower stop scrolling in under one second. It is the most important line of the reel: Instagram ranks reels first on skip rate.
- Use one of five patterns:
  1. Surprising fact, ideally with a number: "Bitcoin fell almost 16% in a weekend."
  2. Direct question to the viewer: "Support messaged you first?"
  3. Myth flip: "Bitcoin is anonymous?" + "Myth."
  4. Curiosity gap that the reel pays off within 3 seconds: "You can't control the price." + "Champions control this instead."
  5. Stakes, what can go wrong: "Exchanges can freeze withdrawals."
- Start with "Bitcoin", "You", a number or a question. Concrete words. White line about 8 words or fewer, gold line about 6 words or fewer.
- Never a general quote that any account could post ("Champions don't wait for motivation", "Think long term"). Champion Mindset #01 with such a hook got 3 views.
- Must be true and paid off by the text that follows. No fear bait ("Bitcoin is dead", "last chance", "before it's too late"), no price predictions, no "you are losing money", no emojis or all-caps hype. Weekly series: no brand names.
- Write three options, then keep the one a stranger would most likely stop for.

## Picture by topic (`kit/pics/`)
institutions · companies · regulation · mining · lightning · technology-quantum · security-hack-crash (hacks, crashes, stress) · custody-keys · records (tax, records) · time-halving · long-term-path · plan-strategy · strategy-move · decision · allocation · discipline · progress-steps · bitcoin-general.
Avoid using the same picture two days in a row.

## Caption template (exactly 5 hashtags)
The "Follow for more:" block is the same on every caption of every series (set by Matthieu on 7 December 2026).
```
<Hook as first line>

<2–3 short sentences: what happened, with date and key facts>

<1–2 short sentences: why it matters>

<Question>? Tell me in the comments.

Follow for more:
Market Intelligence - daily
Champion Mindset - Mondays
Bitcoin Management - Tuesdays
Myth or Fact - Wednesdays
Security Check - Thursdays
Bitcoin in plain words - Fridays.

Sources: <outlet 1>, <outlet 2>.
Educational content. Not investment advice.

#bitcoin #btc #bitcoinnews #<topic> #<topic>
```

## Production
`node kit/render_mi.js brief.json out/YYYY-MM-DD` → `YYYY-MM-DD.mp4`, `_cover.png`, `_beats.png`. The script refuses a hook over 3 lines or text that runs into the footer: shorten the text and render again.
Outputs live on the `reels` branch (last 14 days kept): morning edition `YYYY-MM-DD.mp4`, evening edition `YYYY-MM-DD-pm.mp4`, each with its `_caption.txt`. `log.json` records date, slot, topic, picture and hook. The evening edition covers news since the morning and never repeats the morning story without a new development.

## Champion Mindset and Bitcoin Management (series template)
- Template `kit/series.html`, renderer `node kit/render_series.js item.json out/<ID>`; content in `library/items.json` (CM01–CM09, BM01–BM10), captions in `library/<ID>_caption.txt`. Videos are on the `reels` branch under `library/`.
- Picture band with episode number "#01" and a two-part hook on the left (white line + gold line). Picture placement is set once per picture in `kit/pics.json` (used by all three series): `side` = where the hook goes (left or right), `off` = how far the picture is shifted, so the B king or main object stays fully visible and the text sits on dark space. When a new picture is added, set its entry and check the cover frame.
- Timing (12 s): hook from frame 1 · one-sentence idea at 1.0 s · points 1-2-3 at 1.6 s, 2.2 s, 2.8 s · question 9–12 s (set by Matthieu on 8 December 2026).
- Same writing rules as Market Intelligence. Bitcoin Management never covers trading tools or timing: no leverage, futures, stop losses, limit orders, entry prices, cycle phases, "buy fear / sell greed", "stay invested" or performance promises. No brand or product names. It covers holding and managing: custody and backups, records, allocation limits, review routine, rules written in advance, succession, scams.
- Caption: hook, idea + one plain sentence, the 3 points numbered, question + "Tell me in the comments.", the same "Follow for more:" block as Market Intelligence (7 lines, word for word), disclaimer, exactly 5 hashtags.

## Weekly series plan (from December 2026)
Mon Champion Mindset · Tue Bitcoin Management · Wed Myth or Fact · Thu Security Check · Fri Bitcoin in Plain Words (all ~12:30), plus Market Intelligence at 06:00 and 18:00 every day. CBO Decision (weekend) waits for the app launch.
- Myth or Fact: hook = the belief in white as a question, verdict in gold starting with "Myth." / "Fact." / "Partly true." plus a few words of the reason. Body and points = checked facts only; when a figure is used, verify it in a reliable source before release.
- Security Check: one scam or mistake per reel, what to do instead. No brand or product names.
- Bitcoin in Plain Words: one term per reel, hook = the term + "in plain words:", gold line = a short viral line about it (e.g. "Self-custody in plain words:" + "no company can freeze it."). Question is always "Which word should we explain next?"
- Produced in monthly batches (4 per series), approved by Matthieu before posting.
