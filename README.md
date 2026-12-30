<p align="center">
  <img src="logo.png" alt="TechReps Logo" width="96" />
</p>

<h1 align="center">TechReps</h1>

<p align="center">
  <strong>Free, independent hardware guides and authenticity checks built by the community.</strong><br />
  <a href="https://website.techrepscommunity.workers.dev/">Live Site</a> ·
  <a href="https://discord.com/invite/8SbWtCrnKh">Join Discord</a> ·
  <a href="https://www.reddit.com/r/TechRep/">r/TechRep</a>
</p>

---

## Our Mission

TechReps is a non-profit, volunteer-run hardware registry built around a **transparency-first** approach—helping everyday buyers and enthusiasts see what is actually inside replica electronics, where they fall short of genuine hardware, and how to avoid getting scammed.

- **Transparency first:** We clearly separate hands-on verified data from work-in-progress entries, disclose our verification limits (for example, marking guides that still need physical testing), and stay open about how content is researched and formatted.
- **100% free and independent:** No sponsored rankings, no ad banners, and no paid seller placements.
- **Hardware over hype:** We track real chipsets, sensors, packaging tiers, and firmware quirks instead of seller marketing claims.
- **Community-backed:** Moderated by volunteers with an open Discord ticket tool for seller disputes and legit checks.

---

## Why TechReps Exists

Modern clones look almost identical to genuine hardware on the outside. They copy retail boxes, spoof iOS pairing pop-ups, and print real serial numbers stolen from authentic units—meaning even Apple's official coverage checker can return *"Valid Coverage"* on a fake pair.

At the same time, bad actors regularly mislabel cheap Bluetrum or JL units as higher-tier TigerBuilder (TB) builds, advertise 8 MP camera glasses as "4K," or sell uncertified MagSafe packs and wall bricks without thermal protection.

TechReps exists to cut through that noise in under a minute:

1. **Expose the real physical tells**—things clones still fail at (Apple Watch puck charging, real Find My U1/U2 tracking, camera placement, acoustic mesh vents, and electrical isolation).
2. **Document what's under the hood**—actual SoCs (`Airoha`, `Huilian`, `BES`, `SiFli`, `Jieli`, `Allwinner`, `Bluetrum`, `Realtek`), sub-versions, and companion apps so buyers know exactly what they are looking at.
3. **Keep people safe**—flagging real risks like firmware bricks on TB sub-versions and electrical/overheat hazards on counterfeit chargers and battery packs.

---

## What's in the Guides

| Guide | File | Coverage |
| :--- | :--- | :--- |
| **AirPods Guide** | [`airpods.html`](airpods.html) | 62 models across AirPods, Pro, and Max — chipset & manufacturer filters (`TB`, `HR`, `Huilian`, `BES`, `KingKong`), TB sub-versions, and genuine vs. clone checks. |
| **Smartwatches** | [`smartwatches.html`](smartwatches.html) | 24 models across Huamei / Hello Watch, Microwear, HK Series, and Android 4G clones — real underlying SoCs, displays, and sensor reality checks. |
| **AI Smart Glasses** | [`AI-glasses.html`](AI-glasses.html) | 6 models (`M02X Pro Max`, `MT5 Ultra`, `MT5 Mini`, `MT6`, `MT8`, `MT9`), factory packaging tiers, and merged hardware teardowns. |
| **Speakers, Accessories & Chargers** | [`misc.html`](misc.html) | Acoustic/waterproof limits on clone portable speakers plus thermal & electrical safety checks for MagSafe packs and USB-C charging bricks. |

---

## Project Structure & Running Locally

The site is intentionally built as zero-dependency static HTML, CSS, and vanilla JavaScript so it loads fast anywhere and deploys straight to Cloudflare Workers (`wrangler.jsonc`) with no build step.

```text
TechReps-Website/
├── index.html          # Homepage, guide directory & community stats
├── airpods.html        # AirPods chipset registry & legit-check guide
├── smartwatches.html   # Smartwatch SoC & ecosystem comparison
├── AI-glasses.html     # AI smart glasses catalog, packaging & teardowns
├── misc.html           # Portable speakers, MagSafe packs & USB-C brick safety
├── shared-styles.css   # Shared Liquid Glass theme (Auto / Light / Dark)
├── theme-engine.js     # Theme sync, responsive drawer & tab transitions
├── images/             # Hardware photos, packaging comparisons & icons
└── wrangler.jsonc      # Cloudflare Workers static assets config
```

To preview locally:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

---

## Community & Contributing

Have a hardware sample, PCB photo, teardown finding, or a pair you want legit-checked?

- **Discord:** [Join the TechReps Discord](https://discord.com/invite/8SbWtCrnKh) — 6 active moderators, 6+ community-vetted sellers, and our Dispute Ticket Tool (27 tickets resolved).
- **Reddit:** [r/TechRep](https://www.reddit.com/r/TechRep/)
- **Pull Requests:** Corrections and verified teardown data are always welcome—please include clear photos or app verification screenshots when updating chipset or hardware specs.

---

## AI Usage & Formatting Disclosure

In line with our transparency-first mission, we openly disclose that AI tools are used in this repository to help **format, structure, and organize** information, tables, and web layouts.

- **Hardware facts come from people, not AI:** Chipset mappings, factory packaging tiers, firmware warnings, and authenticity checks are sourced from community teardowns, spec sheets, app checks (such as Flycc), and user reports.
- **No invented specs:** When hardware details are unverified or unreleased, we label them clearly rather than filling gaps with guesses. If you spot an error or outdated entry, open an issue, submit a PR, or flag it in Discord.

---

## License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)** — see the [`LICENSE`](LICENSE) file for details. You are free to use, study, share, and modify this repository as long as derivative works remain open under the same GPL-3.0 license.
