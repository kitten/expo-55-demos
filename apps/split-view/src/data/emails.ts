export type Mailbox = {
  id: string;
  name: string;
  icon: string; // SF Symbol name
  unread: number;
};

export type Email = {
  id: string;
  mailboxId: string;
  from: { name: string; email: string; initials: string; color: string };
  to: string;
  cc?: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  time: string;
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
};

export const MAILBOXES: Mailbox[] = [
  { id: 'inbox',   name: 'Inbox',   icon: 'tray',        unread: 7 },
  { id: 'drafts',  name: 'Drafts',  icon: 'doc',         unread: 2 },
  { id: 'sent',    name: 'Sent',    icon: 'paperplane',  unread: 0 },
  { id: 'junk',    name: 'Junk',    icon: 'xmark.bin',   unread: 3 },
  { id: 'trash',   name: 'Trash',   icon: 'trash',       unread: 0 },
  { id: 'archive', name: 'Archive', icon: 'archivebox',  unread: 0 },
];

export const EMAILS: Email[] = [
  // ── Inbox ──────────────────────────────────────────────────────────────
  {
    id: 'i1',
    mailboxId: 'inbox',
    from: { name: 'Sarah Chen', email: 'sarah.chen@acme.com', initials: 'SC', color: '#007AFF' },
    to: 'me@example.com',
    subject: 'Q4 Design Review — Wednesday at 3 PM',
    preview: "Hi! Just confirming our design review session. I've prepared the new onboarding flow mockups and the revised component library updates…",
    body: `Hi,

Just confirming our design review session for Wednesday at 3:00 PM in Conference Room B.

I've prepared the following for us to go through:

  1. Revised onboarding flow (3 new screens)
  2. Updated color system — dark mode improvements
  3. Component library v2.4 changes
  4. Findings from the last user testing session

Please review the Figma file I shared last Tuesday if you get a chance before the meeting. I'd especially love your thoughts on the new navigation patterns.

Also, the PM team has asked if we can extend by 30 minutes to cover the tablet layouts. Are you available until 4:30?

See you Wednesday!
Sarah`,
    date: 'Today',
    time: '10:42 AM',
    isRead: false,
    isStarred: true,
    hasAttachment: false,
  },
  {
    id: 'i2',
    mailboxId: 'inbox',
    from: { name: 'Alex Rivera', email: 'alex@startuphq.io', initials: 'AR', color: '#34C759' },
    to: 'me@example.com',
    subject: 'Re: Proposal for the new feature set',
    preview: "Thanks for sending over the proposal. The team loves the direction you're heading with the dashboard. A few thoughts after reviewing with engineering…",
    body: `Thanks for sending over the proposal. The team absolutely loves the direction you're heading with the dashboard redesign.

A few thoughts after reviewing with the engineering team:

What we love:
• The new card-based layout is much cleaner
• Performance improvements look great on paper
• The offline-first approach aligns with our roadmap

Questions & concerns:
• Timeline seems aggressive for the data pipeline changes
• Do we have capacity to handle the migration alongside the Q1 release?
• The third-party integration point needs more discussion

Can we set up a 30-minute call this week? I'm free Thursday afternoon or Friday morning.

Best,
Alex`,
    date: 'Today',
    time: '9:15 AM',
    isRead: false,
    isStarred: false,
    hasAttachment: true,
  },
  {
    id: 'i3',
    mailboxId: 'inbox',
    from: { name: 'GitHub', email: 'noreply@github.com', initials: 'GH', color: '#1D1D1F' },
    to: 'me@example.com',
    subject: '[expo/expo] PR #39563: feat: Add SplitView navigator for iPad',
    preview: 'Ubax opened a pull request against the main branch. Changes include Split.Host, Split.Column, and Split.Inspector wrappers…',
    body: `Ubax opened pull request #34521

feat: Add SplitView navigator for iPad

Changes:
  • Implements Split.Host, Split.Column, Split.Inspector wrappers
  • Adds expo-router/unstable-split-view entry point
  • Full TypeScript types and documentation
  • Example app in apps/split-view

Files changed: 24 (+1,847 −43)

Review: https://github.com/expo/expo/pull/39563`,
    date: 'Today',
    time: '8:03 AM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: 'i4',
    mailboxId: 'inbox',
    from: { name: 'Nico Solerieu', email: 'nico@expo.io', initials: 'NS', color: '#AF52DE' },
    to: 'me@example.com',
    subject: 'Brand refresh assets — final 🎨',
    preview: 'Attached are the final brand assets from the refresh project. All files are organized by category. The Figma file is also updated…',
    body: `Hi,

Attached are the final brand assets from our 3-month brand refresh project. Everything has been organized and exported as specified.

Included in the package:
  • Logo suite (SVG, PNG, PDF) — light, dark, monochrome
  • Color palette (Figma, Sketch, Adobe formats)
  • Typography guide (Inter + custom display typeface)
  • Iconography set (320 icons, 2px stroke, SF-compatible)
  • Motion guidelines document
  • Brand usage handbook (PDF, 47 pages)

All files are in the shared Dropbox folder I sent yesterday. Let me know if anything is missing.

This has been such a fun project — the rebrand really does feel fresh and modern. Can't wait to see it live!

Cheers,
Priya`,
    date: 'Yesterday',
    time: '4:55 PM',
    isRead: false,
    isStarred: true,
    hasAttachment: true,
  },
  {
    id: 'i5',
    mailboxId: 'inbox',
    from: { name: 'Marcus Webb', email: 'marcus@techcorp.com', initials: 'MW', color: '#FF9500' },
    to: 'me@example.com',
    subject: 'Budget approved — Infrastructure upgrades',
    preview: "Great news — Finance has approved the infrastructure upgrade budget for Q1. Here's a breakdown of approved line items and next steps…",
    body: `Team,

Great news — Finance has approved the infrastructure upgrade budget for Q1.

Approved line items:
  • Cloud migration:      $48,000
  • CDN expansion:        $12,500 / year
  • Monitoring tooling:    $8,200 / year
  • Security audit:       $15,000 (one-time)

Next steps:
  1. Vendor selection calls (week of Jan 20)
  2. Procurement order by Jan 31
  3. Migration kickoff February 3

I'll send calendar invites for the vendor calls shortly. Marcus on infra will lead the technical evaluation.

Thanks everyone for the detailed breakdown in the proposal — it made the approval process very smooth.

Marcus`,
    date: 'Yesterday',
    time: '11:30 AM',
    isRead: true,
    isStarred: false,
    hasAttachment: true,
  },
  {
    id: 'i6',
    mailboxId: 'inbox',
    from: { name: 'Lin Zhao', email: 'lin@reactuniverseconf.com', initials: 'LZ', color: '#5AC8FA' },
    to: 'me@example.com',
    subject: 'Speaking slot at React Universe Conf 2025',
    preview: "We'd love to have you speak at React Universe Conf 2025 in Kraków! The conference runs September 4–6. Your pitch could cover Expo 55 features…",
    body: `Hi,

We'd love to have you as a speaker at React Universe Conf 2025!

Details:
  📅  September 4–6, 2025
  📍  Kraków, Poland (+ online stream)
  🎤  30-minute talk + 10-minute Q&A
  💰  Travel, accommodation, and speaker fee included

Proposed track: "Native First" — talks about truly native mobile experiences using React Native and Expo.

Your pitch could cover Expo 55 features, SplitView navigation, or the Apple Zoom transitions — all very hot topics this year.

Submission deadline: March 15, 2025

Interested? Let me know and I'll send the full speaker brief.

Best,
Lin Zhao
Program Chair, React Universe Conf`,
    date: 'Monday',
    time: '3:22 PM',
    isRead: false,
    isStarred: true,
    hasAttachment: false,
  },
  {
    id: 'i7',
    mailboxId: 'inbox',
    from: { name: 'Emma Thompson', email: 'emma.t@agency.co', initials: 'ET', color: '#FF2D55' },
    to: 'me@example.com',
    cc: 'team@agency.co',
    subject: 'Client presentation slides — needs review by tomorrow',
    preview: "Hi! I've updated the client deck based on last week's feedback. Could you take a look before I send it to the client? Main changes: new metrics, updated roadmap…",
    body: `Hi!

I've updated the client presentation based on last week's feedback session. Could you review before I send it to the client?

Main changes:
  • Slide 4: Replaced old metrics with Q4 actuals
  • Slide 7: New case study from the Acme project
  • Slide 12: Updated roadmap timeline (launch moved to March)
  • Added executive summary at the beginning
  • General: standardized fonts and spacing throughout

The deck is now 18 slides (down from 24) — much tighter.

I'd love feedback by EOD tomorrow — the client call is Thursday at 9 AM.

The Figma prototype is also updated if you want to walk through the interactive version.

Thanks!
Emma`,
    date: 'Sunday',
    time: '9:45 AM',
    isRead: false,
    isStarred: false,
    hasAttachment: true,
  },
  {
    id: 'i8',
    mailboxId: 'inbox',
    from: { name: 'Ryan Costa', email: 'ryan@expo.dev', initials: 'RC', color: '#5E5CE6' },
    to: 'me@example.com',
    subject: 'Expo SDK 55 — Release Notes',
    preview: "Expo SDK 55 is now available! Highlights include the SplitView navigator for iPad, Apple Zoom transitions, Toolbar API improvements, and expo-audio v2…",
    body: `Expo SDK 55 is now available! 🎉

New APIs:
  • SplitView navigator for iPad (unstable)
  • Apple Zoom transitions (iOS 18+)
  • Toolbar API — bottom toolbar, menus, badge, spacer
  • expo-audio v2 with redesigned recording API
  • expo-glass-effect — liquid glass backdrops

Breaking changes:
  • expo-av fully deprecated → use expo-audio and expo-video
  • React Native 0.83 required
  • New Metro config format

Upgrade:
  npx expo install --fix

Full changelog: https://expo.dev/changelog/sdk-55

Questions? Drop by #sdk-55 in the Expo Discord.

— The Expo Team`,
    date: 'Dec 20',
    time: '10:00 AM',
    isRead: true,
    isStarred: true,
    hasAttachment: false,
  },
  {
    id: 'i9',
    mailboxId: 'inbox',
    from: { name: 'Tim Baker', email: 'tim@legal.firm', initials: 'TB', color: '#8E8E93' },
    to: 'me@example.com',
    subject: 'Contract renewal — Action required by Jan 30',
    preview: 'This is a reminder that your service agreement is due for renewal on January 30, 2025. Please review and sign the attached documents…',
    body: `Dear Client,

Your service agreement is due for renewal on January 30, 2025.

Key changes from the previous term:
  • Service scope expanded to include 24/7 support
  • Updated SLA — critical: 1 hr, high: 4 hr
  • New data processing addendum (GDPR compliant)
  • 3% rate adjustment effective February 1

To renew:
  1. Review the attached agreement (3 pages)
  2. Sign electronically via the DocuSign link on page 3
  3. Return by January 30, 2025

Please contact our office with any questions.

Regards,
Tim Baker
Senior Associate`,
    date: 'Dec 18',
    time: '2:10 PM',
    isRead: true,
    isStarred: false,
    hasAttachment: true,
  },
  {
    id: 'i10',
    mailboxId: 'inbox',
    from: { name: 'Jess Park', email: 'jess@office.co', initials: 'JP', color: '#FF6B6B' },
    to: 'me@example.com',
    subject: 'New office hours slot — Tuesday 2 PM',
    preview: "I have a new opening for office hours next Tuesday at 2 PM PST. Happy to cover app architecture, Expo best practices, or startup product questions…",
    body: `Hey!

I have a new opening for office hours next Tuesday at 2 PM PST. Let me know if you'd like it!

Topics I can help with:
  • App architecture and state management
  • Expo and React Native best practices
  • App Store submission and review process
  • Early-stage product decisions
  • Fundraising and pitch deck feedback

Book via Calendly: [link in bio]

If that slot doesn't work, I'll have more openings in the week of Jan 27.

Looking forward to chatting!
Jess`,
    date: 'Dec 16',
    time: '5:00 PM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },

  // ── Drafts ─────────────────────────────────────────────────────────────
  {
    id: 'd1',
    mailboxId: 'drafts',
    from: { name: 'Me', email: 'me@example.com', initials: 'ME', color: '#007AFF' },
    to: 'team@acme.com',
    subject: 'Re: Q1 planning kickoff agenda',
    preview: 'Hi team, thanks for putting this together. A few things I wanted to add before we send to the wider group…',
    body: `Hi team,

Thanks for putting this together. A few things I wanted to add before we send to the wider group:

  1. We should include a 15-minute buffer after the OKR review
  2. Can we move the budget discussion to Wednesday? Most of the finance folks are traveling Monday.
  3. I'd like to add a "lessons learned from Q4" segment — only 10 minutes but really valuable for context

Let me know if these changes work.

— draft, not sent —`,
    date: 'Today',
    time: '7:30 AM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: 'd2',
    mailboxId: 'drafts',
    from: { name: 'Me', email: 'me@example.com', initials: 'ME', color: '#007AFF' },
    to: 'priya@design.co',
    subject: 'Feedback on brand assets',
    preview: "Hi Priya, just went through the full brand package — it's stunning. A couple of small notes on the iconography set…",
    body: `Hi Priya,

Just went through the full brand package — it's absolutely stunning. A couple of small notes:

Iconography:
  • The "settings" icon feels slightly heavier than the others
  • Stroke on "share" icon could be tightened at small sizes

Colors:
  • Love the primary blue — very distinct
  • The secondary teal might clash with our existing green in the app

Everything else is perfect. Really impressive work.

— draft, not sent —`,
    date: 'Yesterday',
    time: '6:15 PM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },

  // ── Sent ───────────────────────────────────────────────────────────────
  {
    id: 's1',
    mailboxId: 'sent',
    from: { name: 'Me', email: 'me@example.com', initials: 'ME', color: '#007AFF' },
    to: 'sarah.chen@acme.com',
    subject: 'Re: Q4 Design Review — Wednesday at 3 PM',
    preview: "Confirmed! I'll have the component library review ready. See you in Conference Room B at 3 PM.",
    body: `Hi Sarah,

Confirmed! I'll have the component library review ready and have gone through the Figma file.

See you in Conference Room B at 3 PM. And yes, 4:30 works fine — happy to cover the tablet layouts too.

Thanks for organizing!`,
    date: 'Today',
    time: '11:05 AM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: 's2',
    mailboxId: 'sent',
    from: { name: 'Me', email: 'me@example.com', initials: 'ME', color: '#007AFF' },
    to: 'lin@reactuniverseconf.com',
    subject: 'Re: Speaking slot at React Universe Conf 2025',
    preview: "Hi Lin, I'd love to speak at React Universe! I'm thinking a talk on Expo 55's new native APIs — SplitView, zoom transitions, and the toolbar API…",
    body: `Hi Lin,

I'd love to speak at React Universe Conf 2025!

Proposed talk: "Native by Default: Building iPad apps with Expo 55"

I'd cover:
  • SplitView navigator — 3-column iPad layouts with zero native code
  • Apple Zoom transitions — fluid navigation with one line of JSX
  • New Toolbar API — composable bottom and header toolbars
  • expo-glass-effect — liquid glass in React Native

Demo-heavy, ~60% live coding, 40% slides.

Let me know if this fits the "Native First" track!

Best,
[Me]`,
    date: 'Monday',
    time: '5:10 PM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },

  // ── Junk ───────────────────────────────────────────────────────────────
  {
    id: 'j1',
    mailboxId: 'junk',
    from: { name: 'BestDeals247', email: 'promo@bestdeals247.biz', initials: 'BD', color: '#FF3B30' },
    to: 'me@example.com',
    subject: '🔥 You have been selected! Claim your $500 gift card NOW',
    preview: "Congratulations! You've been randomly selected to receive a $500 gift card. Click here to claim before midnight…",
    body: `CONGRATULATIONS!!!

You have been RANDOMLY SELECTED to receive a $500 Amazon gift card!

Click here to claim: [suspicious link]

This offer expires at MIDNIGHT tonight. Don't miss out!

Unsubscribe | Terms`,
    date: 'Today',
    time: '6:00 AM',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: 'j2',
    mailboxId: 'junk',
    from: { name: 'NoReply Notifications', email: 'noreply@spamservice.net', initials: 'NR', color: '#FF3B30' },
    to: 'me@example.com',
    subject: 'Your account requires immediate verification',
    preview: 'We noticed suspicious activity on your account. Please verify your identity immediately to avoid suspension…',
    body: `IMPORTANT SECURITY NOTICE

We detected suspicious activity on your account.

Please verify your identity within 24 hours to avoid suspension.

Verify now: [suspicious link]

Failure to verify will result in account termination.`,
    date: 'Yesterday',
    time: '2:34 AM',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: 'j3',
    mailboxId: 'junk',
    from: { name: 'Pharmacy Online', email: 'deals@rx-online.biz', initials: 'PO', color: '#FF3B30' },
    to: 'me@example.com',
    subject: 'Best prices on prescriptions — no prescription needed!',
    preview: 'Save up to 90% on all medications. No prescription required. Fast shipping worldwide…',
    body: `SAVE UP TO 90% ON ALL MEDICATIONS

No prescription required! Fast worldwide shipping!

Browse our catalog: [suspicious link]

Use code SAVE90 at checkout.`,
    date: 'Dec 28',
    time: '4:12 AM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },

  // ── Archive ─────────────────────────────────────────────────────────────
  {
    id: 'a1',
    mailboxId: 'archive',
    from: { name: 'Vercel', email: 'noreply@vercel.com', initials: 'VC', color: '#000000' },
    to: 'me@example.com',
    subject: 'Deployment successful: expo-55-demos → production',
    preview: 'Your project expo-55-demos has been deployed to production. Build time: 1m 34s. View deployment →',
    body: `Your deployment is live!

Project:    expo-55-demos
Branch:     main
Commit:     feat: add split view demo (abc1234)
URL:        https://expo-55-demos.vercel.app
Duration:   1m 34s
Functions:  3

View deployment → https://vercel.com/dashboard`,
    date: 'Dec 24',
    time: '11:20 AM',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
];
