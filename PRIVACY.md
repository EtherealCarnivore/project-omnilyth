# Privacy Policy

**Effective Date:** February 21, 2026
**Last Updated:** December 30, 2026

## Our Commitment

Omnilyth is a free, community-driven toolkit for Path of Exile players. **We do not track users, sell data, or serve advertisements.** Since November 2026 we count which pages are used and for how long, anonymously and without cookies (see section 4); you can opt out with one click. This privacy policy explains what data we access, how we use it, and your rights.

---

## What We Collect

### 1. **No Personal Information Required**

You can use Omnilyth without creating an account or providing personal information. We do not collect:
- ❌ Names
- ❌ Email addresses
- ❌ Phone numbers
- ❌ Physical addresses
- ❌ Credit card information

### 2. **Browser Storage (LocalStorage)**

We store data in your browser to enhance your experience:

| Data | Purpose | Storage |
|------|---------|---------|
| League selection | Remember your preferred league | `localStorage` |
| Pinned modules | Save your favorite calculators | `localStorage` |
| Design variant preference | Remember v1/v2 layout choice | `localStorage` |
| Leveling progress | Track completed acts/quests | `localStorage` |
| Regex library | Save your custom regex patterns | `localStorage` |
| Patch notes read status | Track which patch notes you've read | `localStorage` |

**Important:** This data **never leaves your device**. It's stored locally in your browser and is automatically deleted if you clear your browser data.

### 3. **No Cookies**

We do **not** use cookies for tracking. The only cookies we use are:
- **Technical cookies** (when OAuth is implemented) - Secure httpOnly cookies for authentication tokens only

### 4. **Anonymous Page Statistics (no tracking)**

When you open a page, your browser sends one small record to our own server (`api.omnilyth.app`, a Cloudflare Worker), and another when you leave it. Each record contains only:

- The page path (e.g. `/crafting/fusing`)
- How long the page was visible on screen
- The active game mode (PoE 1 or PoE 2)
- Screen size class (mobile, tablet or desktop)
- Your country as a two-letter code, added by Cloudflare's network
- On the first page of a visit only: the name of the site that linked you here (e.g. `reddit.com`), or "direct". Only the site name is kept, never the address of the page you came from. If the link you followed carried a tag (an address ending in `?ref=`, for example the id of the YouTube video whose description linked here), that tag is kept too, and then removed from the address bar.

When you follow a featured-creator or featured-build link (for example to YouTube or Mobalytics), one more record of the same kind is sent, naming which link it was, where on the page it sat and which featured build it belongs to. Nothing about you or your account on those sites is included.

**Short links.** When you open an Omnilyth short link (an address starting `omnilyth.app/s/`), our server sends you on to its destination and records five things: which short link it was, your country as a two-letter code, whether the device was a phone or a computer, whether the request looked like a link-preview bot, and the hour of day on your clock with its difference from UTC (for example 14, UTC+2; the name of your time zone is not kept). The short link never loads the site, so the opt-out switch below, which is saved in your browser, cannot be read for it; Global Privacy Control and Do Not Track are honoured and then nothing is recorded.

We store **no** IP address, cookie, user ID, session ID or browser fingerprint, so records can't be joined into one person's history. Records are kept in Cloudflare Analytics Engine for 90 days and are never shared or sold. We use them only to see which tools are used and which need work.

**Turning it off:** click "Opt out of anonymous statistics" on the [privacy page](https://omnilyth.app/privacy). If your browser sends Global Privacy Control or Do Not Track, nothing is sent at all.

We do **not** use:
- ❌ Google Analytics or any third-party analytics service
- ❌ Facebook Pixel
- ❌ Tracking pixels
- ❌ Heatmaps
- ❌ Session recording
- ❌ A/B testing services
- ❌ Advertising networks

---

## What We Access (When You Use OAuth)

**Note:** OAuth integration is currently in development. When implemented, the following will apply:

### Path of Exile Account Data

If you choose to **"Login with Path of Exile"**, we will request access to:

| Data Type | What We See | Why We Need It | How We Use It |
|-----------|-------------|----------------|---------------|
| **Account Profile** | Your PoE account name | To personalize the site | Display "Logged in as: YourName" |
| **Character List** | Character names, levels, classes | To import your characters | Show in build planner |
| **Stash Tabs** | Gem items in your stash | To scan for owned gems | Highlight gems you already have |

### What We Do NOT Access

Even with OAuth, we **cannot** and **will not** access:
- ❌ Your password (handled by GGG)
- ❌ Payment information
- ❌ Private messages
- ❌ Trade history
- ❌ MTX purchases
- ❌ Email address (unless GGG provides it)

### User Consent

Before accessing your PoE account:
1. **You click** "Login with Path of Exile"
2. **GGG shows you** exactly what we're requesting
3. **You approve** or deny the request
4. **You can revoke** access anytime at pathofexile.com/my-account

We only access data **you explicitly authorize**.

---

## How We Use Data

### What We DO:

✅ **Store data in your browser** (localStorage/sessionStorage)
- League preference
- Calculator settings
- Saved regex patterns
- Leveling progress

✅ **Fetch prices from poe.ninja**
- Public API calls
- Cached for 24 hours
- No user data sent

✅ **Proxy API requests** (via Netlify Functions)
- To avoid CORS issues
- To secure OAuth tokens
- No logging or storage

✅ **Submit feedback** (with your permission)
- Creates GitHub issues
- Only includes data you provide in the form
- No automatic user tracking

### What We DON'T Do:

❌ **No server-side storage**
- We don't have a database
- We can't store your data even if we wanted to

❌ **No behavioral tracking**
- We don't track clicks or scrolls, apart from counting follows of featured links (section 4)
- We count page views and time on page anonymously (section 4), never per person
- We don't build user profiles

❌ **No third-party data sharing**
- We don't sell data (we don't have any to sell!)
- We don't share data with advertisers
- We don't use third-party analytics services

❌ **No monetization**
- No ads
- No premium features
- No data mining
- Completely free

---

## Data Security

### How We Protect Your Data

🔒 **HTTPS Everywhere**
- All connections encrypted
- No unencrypted transmission

🔒 **Secure Token Storage**
- Access tokens: Memory only (cleared on tab close)
- Refresh tokens: httpOnly cookies (can't be accessed by JavaScript)
- Client secrets: Server-side only (Netlify environment variables)

🔒 **No Data Persistence**
- SessionStorage cleared when you close the tab
- LocalStorage can be cleared anytime
- No server-side storage

🔒 **Open Source Code**
- All code is public (or will be)
- Community can audit for security issues
- Transparent implementation

### Your Responsibilities

- **Keep your browser secure** - Update regularly, use strong passwords
- **Clear browser data** - If using a shared computer
- **Revoke OAuth access** - If you no longer want us to access your PoE account

---

## Your Rights

### You Can Always:

✅ **View your data** - Check localStorage in browser DevTools
✅ **Delete your data** - Clear browser storage (Settings → Clear Data)
✅ **Revoke OAuth** - Visit pathofexile.com/my-account/applications
✅ **Export your data** - Copy localStorage data (all text, easily portable)
✅ **Use without account** - No registration required for most features

### GDPR Compliance (If Applicable)

If you're in the EU, you have additional rights:
- **Right to Access** - See what data we have (none on our servers!)
- **Right to Deletion** - Request data deletion (clear localStorage)
- **Right to Portability** - Export your data (JSON format)
- **Right to Rectification** - Correct inaccurate data (edit localStorage)

**Since we don't store user data on servers**, most GDPR requests are handled client-side (clear your browser data).

---

## Third-Party Services

### Data Fetched From:

**poe.ninja API**
- Public price data
- No user tracking
- See [poe.ninja Privacy Policy](https://poe.ninja)

**Path of Exile API** (when OAuth implemented)
- Your PoE account data (with your consent)
- See [GGG Privacy Policy](https://www.pathofexile.com/privacy-policy)

**GitHub Issues** (for feedback)
- Creates public issues with data you provide
- See [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement)

**Netlify** (hosting)
- Edge functions for API proxying
- No user tracking configured
- See [Netlify Privacy Policy](https://www.netlify.com/privacy/)

### We Don't Send Data To:

❌ Advertising networks
❌ Third-party analytics services
❌ Social media trackers
❌ Data brokers
❌ Marketing platforms

---

## Children's Privacy

Omnilyth is not directed at children under 13. We do not knowingly collect information from children. If you're under 13, please don't use OAuth features.

Path of Exile is rated M (Mature 17+). Please follow GGG's age requirements.

---

## Changes to This Policy

We may update this privacy policy to reflect:
- New features (e.g., OAuth implementation)
- Legal requirements
- User feedback

**How we'll notify you:**
- Update "Last Updated" date
- Post notice on homepage
- GitHub commit message

**Your continued use** of Omnilyth after changes means you accept the updated policy.

---

## Data Retention

### LocalStorage Data
- **Retained:** Until you clear browser data
- **Deleted:** When you clear browser storage or uninstall browser

### OAuth Tokens
- **Access tokens:** Expire after 28 days
- **Refresh tokens:** Cleared when you logout
- **Stored:** In secure httpOnly cookies only

### No Server-Side Data
- We don't have a database
- Nothing to retain on our side
- All data is client-side

---

## Contact Us

Questions about privacy?

- **GitHub Issues:** https://github.com/EtherealCarnivore/project-omnilyth/issues
- **Reddit:** r/pathofexile (mention @Omnilyth)
- **In-App Feedback:** Use the feedback button (bottom-right)

We respond to privacy inquiries within 7 days.

---

## Transparency Commitment

**We believe in radical transparency:**
- All code is open source (or will be)
- No hidden tracking
- No dark patterns
- No data collection beyond what's necessary
- Clear explanations of what we access and why

**November 2026 change:** we added anonymous, cookieless page statistics (section 4). This policy previously said any analytics would be opt-in. We chose on-by-default with a one-click opt-out instead, because opt-in counts would only show the few visitors who find the setting and wouldn't tell us which tools need work. To keep the rest of that promise we:
1. Announced it on the homepage
2. Explain exactly what is sent, and why, in section 4
3. Provide a one-click opt-out on the privacy page, and send nothing at all to browsers with Global Privacy Control or Do Not Track

**December 2026 change:** section 4 now also records the referring site's name on the first page of a visit, and counts follows of featured-creator / featured-build links. Both use the same anonymous record, the same opt-out and the same GPC / Do Not Track rule; the referring site is kept as a bare site name, never a page address. From 10 December 2026 a visit's first record also keeps the link's `?ref=` tag when there is one, and link follows name the featured build they belong to.

**30 December 2026 change:** section 4 now also covers Omnilyth short links (`omnilyth.app/s/`). Opening one records the link, your country, phone or computer, whether it looked like a preview bot, and the hour of day on your clock with its difference from UTC. It is the same kind of anonymous record, kept the same 90 days, with no IP address, cookie or identifier. The opt-out switch cannot apply to a redirect, so Global Privacy Control and Do Not Track are the way to turn it off.

**If we ever collect anything beyond section 4, we will make it opt-in only.**

**Our promise:** Omnilyth will always prioritize user privacy over monetization.

---

## Legal Compliance

### Applicable Laws
- GDPR (EU General Data Protection Regulation) - ✅ Compliant (no data stored)
- CCPA (California Consumer Privacy Act) - ✅ Compliant (no data sold)
- COPPA (Children's Online Privacy Protection Act) - ✅ Compliant (no data collection from children)

### Terms Summary
- **No warranties** - Use at your own risk
- **No liability** - We're not responsible for calculator errors or game decisions
- **Open source** - MIT License (see LICENSE file)
- **Fair use** - Game data used for informational purposes only

---

**Summary:** We don't collect personal data, we don't track you, we don't serve ads. Apart from anonymous page counts you can opt out of, everything stays in your browser. When OAuth is added, you'll explicitly authorize what we access, and you can revoke it anytime.

**Questions? Ask us!** We're here to help, not to collect data.

---

*This privacy policy is written in plain English, not legalese. If anything is unclear, please ask.*

*Omnilyth is a fan-made tool. We are not affiliated with Grinding Gear Games.*
