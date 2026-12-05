# Instagram reel standard — Market Intelligence (daily)

Approved by Matthieu on 5 December 2026. Follow it with discipline: same layout, same timing, same writing rules every day.
The other two series (Champion Mindset 2×/week, Bitcoin Management 2×/week) use the same frame; their templates are not yet approved.

## Brand frame (all series)
- 1080 × 1920, black background, champagne gold #C8AB73, white text. Fonts: Poppins (text), Lora italic (Mindset quotes only).
- Top centre: the B-king emblem with its own gold ring only (no extra ring). No "Kingfoundry" or other name on the reel for now.
- Series name under the emblem in bold spaced gold capitals with a soft glow, short gold line below.
- Footer, same place every time: "Educational content. Not investment advice."
- No text in the zones Instagram covers (top ~200 px, right column above the caption, bottom ~380 px).

## Market Intelligence layout
- Picture band under the series name: one picture from the app's learning library (`kit/pics/`), chosen by topic, subject on the right, slow zoom.
- Hook on the dark left side of the picture, with the date above it (posting day, e.g. "SUN 6 DEC 2026"). Max 3 lines.
- Below the picture: "WHAT HAPPENED" and "WHY IT MATTERS" (bold gold with a gold bar), each followed by its text.
- Last beat: one question, "Answer in the comments".

## Timing (12 s, loops)
0–2 s hook only · 2 s "What happened" appears · 5 s "Why it matters" appears · 9–12 s question, then back to the hook. No audio in the file: Matthieu adds a trending track in Instagram.

## Writing rules
- Plain English for non-native speakers and non-experts. Sentences of about 12 words or fewer. Everyday words.
- No jargon (no "leverage", "liquidation", "forced sellers", "drawdown", "ETF flows" etc.). If a technical idea is needed, say it plainly ("traders who used borrowed money had to sell").
- One story per reel: the most important Bitcoin news of the last 24–36 hours for a long-term individual holder.
- Facts only, verified in at least one reliable source. A reported price level may be stated as news ("Bitcoin falls under $42,000"). Never a forecast, price target, chart reading, buy/sell call or product recommendation. Bitcoin only: no other coins.
- Hook: short, concrete, makes people stop. No clickbait that the facts do not support.
- "Why it matters": what it means for someone with a long-term plan, in general terms, never personal advice.
- Question: simple yes/no or short-answer question linked to the topic.

## Picture by topic (`kit/pics/`)
institutions · companies · regulation · mining · lightning · technology-quantum · security-hack-crash (hacks, crashes, stress) · custody-keys · records (tax, records) · time-halving · long-term-path · plan-strategy · strategy-move · decision · allocation · discipline · progress-steps · bitcoin-general.
Avoid using the same picture two days in a row.

## Caption template (exactly 5 hashtags)
```
<Hook as first line>

<2–3 short sentences: what happened, with date and key facts>

<1–2 short sentences: why it matters>

<Question>? Tell me in the comments.

Follow for daily Market Intelligence.

Sources: <outlet 1>, <outlet 2>.
Educational content. Not investment advice.

#bitcoin #btc #bitcoinnews #<topic> #<topic>
```

## Production
`node kit/render_mi.js brief.json out/YYYY-MM-DD` → `YYYY-MM-DD.mp4`, `_cover.png`, `_beats.png`. The script refuses a hook over 3 lines or text that runs into the footer: shorten the text and render again.
Daily outputs live on the `reels` branch (last 14 days kept), with `log.json` recording date, topic, picture and hook.
