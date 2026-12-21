import type { StarterInsight } from "./types";

export const WEB_C: StarterInsight[] = [
  {
    slug: "web-app-security-basics",
    title: "Web App Security Basics Every Business Owner Should Insist On",
    seoTitle: "Web App Security Basics for Business Owners",
    summary:
      "The security basics a business owner should demand from any custom web app: sign-in, permissions, backups, updates, HTTPS, least privilege and audit logs.",
    category: "Web apps",
    takeaways: [
      "You do not need to be technical to ask the right security questions, and a good developer will welcome them.",
      "Strong sign-in, sensible permissions and encrypted connections stop most everyday problems before they start.",
      "Backups only count if someone has tested restoring them.",
      "Updates and monitoring are ongoing work, so security has to be part of the maintenance plan, not a one-time launch task.",
      "Audit logs turn 'what happened?' from guesswork into a quick lookup.",
    ],
    body: `A custom web app usually holds the information your business cares about most: customer records, pricing, schedules, invoices and sometimes personal details about employees or clients. If that information leaks, gets deleted or is quietly changed, the damage lands on you, not on the developer who built it.

The good news is that most security problems in small business apps come from a short list of basics being skipped. You do not need to understand the code to insist on them. This guide lists what to ask for, what a reasonable answer sounds like, and where the trade-offs are.

## Sign-in that is hard to abuse

Authentication is the technical word for proving who someone is, usually with a sign-in screen. It is the front door of your app, so it deserves the most attention.

Ask for:

- **Proven sign-in tools, not home-made ones.** Password storage, reset emails and session handling are easy to get subtly wrong. A developer should use a well-maintained authentication library or service rather than writing it from scratch.
- **Two-factor authentication (2FA)** for anyone with admin or financial access. 2FA means a second step, such as a code from a phone app, so a stolen password alone is not enough.
- **Single sign-on where it fits.** If your staff already use Microsoft 365 or Google Workspace, letting them sign in with those accounts means one less password to manage and an easy way to cut off access when someone leaves.
- **Sensible limits on failed attempts**, so nobody can guess passwords endlessly.
- **Sessions that expire** on shared or public computers.

## Permissions and least privilege

Least privilege means every person and every system gets only the access they need to do their job, and nothing more. A dispatcher does not need to export the full customer list. A part-time bookkeeper does not need to delete user accounts.

In practice this means the app should check permissions on the server for every action, not just hide buttons in the interface. Hiding a button is a convenience; checking on the server is the actual protection. Ask your developer directly: 'If someone found the address of an admin page, could a regular user open it?' The answer should be a confident no.

Least privilege applies behind the scenes too. Database passwords, payment keys and email service keys should be stored securely, never in the code itself, and each should have only the permissions it needs. Planning who sees what is a topic of its own, covered in [planning user roles and permissions](/insights/user-roles-and-permissions).

## HTTPS and protecting data in transit

HTTPS is the padlock in the browser address bar. It encrypts everything travelling between the user's browser and your app, so nobody on the same coffee shop Wi-Fi can read passwords or customer details.

For any modern app this should be non-negotiable and automatic. Most current hosting platforms provide certificates for free and renew them on their own. Also ask that the app refuse plain, unencrypted connections entirely rather than offering both.

Data at rest (stored in the database and file storage) should also be encrypted by the hosting provider. This is standard on reputable platforms, but it is worth confirming in writing.

## Backups you have actually tested

A backup protects you from mistakes as much as attacks: a staff member deleting the wrong records, a bad import, or a bug that overwrites data.

Ask four questions:

1. How often is the data backed up, and how far back can it go?
2. Where are backups stored, and are they separate from the live system?
3. Who can restore a backup, and how long would it take?
4. When was a restore last tested?

The last question matters most. A backup nobody has ever restored is a hope, not a plan. Also ask about uploaded files (documents, photos, PDFs), which are sometimes stored separately from the database and missed by backup routines.

## Updates, patches and monitoring

Every web app is built on dozens of open-source packages and hosting components. Security flaws are found in these regularly, and fixes are released. An app that is never updated slowly becomes easier to attack, even if nobody touches the code.

This is why security is ongoing work. A sensible maintenance arrangement includes:

- Regular dependency updates, with automated alerts when a known vulnerability affects the app.
- Monitoring for errors and unusual activity, such as a spike in failed sign-ins.
- A clear contact and process when something looks wrong.

If your developer's quote ends at launch with no plan for updates, ask what happens after. The article on [web app hosting and maintenance](/insights/web-app-hosting-and-maintenance) covers what a reasonable ongoing plan looks like.

## Audit logs

An audit log is a record of who did what and when: who changed a price, who deleted a customer, who exported a report. Without one, investigating a problem means asking around and guessing.

A useful audit log:

- Records important actions, not every click.
- Shows the user, the time, the record affected and ideally the before and after values.
- Cannot be edited or deleted by regular users, including most admins.
- Is easy for an owner to search.

Audit logs also deter misuse. People are more careful when they know changes are recorded.

## Input validation and common attacks

Many well-known attacks work by sending the app unexpected input: text in a form that tricks the database, or a script hidden in a comment field that runs in someone else's browser. A competent developer guards against these by default, using frameworks that handle them safely and by checking every piece of data the server receives.

You do not need to know the names of these attacks. You can ask whether the developer follows a recognized checklist, such as the OWASP Top 10 (a widely used list of the most common web app security risks), and whether the app gets a review or test before launch.

## Privacy and Canadian obligations

If your app stores personal information about customers or employees, Canadian privacy law applies. For most private-sector businesses that means PIPEDA, the federal privacy law, which requires reasonable safeguards and, in certain cases, reporting breaches. Some provinces and sectors have additional rules. This is general information, not legal advice; the Office of the Privacy Commissioner of Canada publishes plain-language guidance for businesses.

From a security point of view, the simplest privacy measure is to collect less. Data you never store cannot leak.

## Realistic trade-offs

Security has costs. Two-factor sign-in adds a step for users. Detailed audit logs take time to design. Frequent updates need someone to test them. For a small internal tool, a lighter approach may be fine; for an app holding health, financial or client information, more care is justified. The right level depends on what would happen if the data were exposed, and a good developer will talk through that with you rather than treat every app the same.

## How WebBuzz can help

WebBuzz has built custom web apps and websites since 2003, using Next.js, React, TypeScript, Convex and Vercel. Projects come with a fixed quote, weekly progress with live preview links, and you own the code. See [web app development](/services/web-app-development) or [get in touch](/contact) to talk through the security needs of your app.`,
    faqs: [
      {
        q: "How do I know if my developer is taking security seriously?",
        a: "Ask specific questions: how passwords are stored, whether permissions are checked on the server, how backups are tested and how updates are handled after launch. A developer who takes security seriously will answer clearly and without getting defensive. Vague answers or 'we have never had a problem' are warning signs.",
      },
      {
        q: "Is HTTPS enough to make my web app secure?",
        a: "No. HTTPS protects data while it travels between the browser and the server, but it does nothing about weak passwords, poor permissions or missing backups. It is one essential layer among several.",
      },
      {
        q: "Do small business apps really get attacked?",
        a: "Yes. Many attacks are automated and scan the internet for any app with known weaknesses, regardless of the size of the business. Mistakes by staff and missing backups also cause real losses, so the basics matter even if nobody targets you directly.",
      },
      {
        q: "Should I pay for a security audit?",
        a: "For apps that hold sensitive personal, financial or health information, an independent review before launch is worth considering. For smaller internal tools, a developer following a recognized checklist and good maintenance practices is often enough. The decision should match the risk.",
      },
    ],
    service: "web-app-development",
  },
  {
    slug: "user-roles-and-permissions",
    title: "Planning User Roles and Permissions for Your Web App",
    seoTitle: "User Roles and Permissions for Web Apps",
    summary:
      "How to plan user roles for a business web app: admin, staff and client access, what each should see, handling exceptions and keeping a clear audit trail.",
    category: "Web apps",
    takeaways: [
      "Roles should be planned from real job tasks, before any screens are designed.",
      "Most small business apps need only a handful of roles, plus a way to handle the occasional exception.",
      "Clients and outside users need the strictest limits: they should only ever see their own records.",
      "An audit trail of permission changes is as important as one for data changes.",
    ],
    body: `When a business app has more than a couple of users, the question of who can see and do what comes up quickly. The receptionist should be able to book appointments but not change prices. A client should see their own invoices and nobody else's. A manager wants reports; a technician just wants today's jobs.

Planning this early saves money. Permissions touch almost every screen and every piece of data, so adding them after the app is built means revisiting nearly everything. This guide explains how to think about roles in plain terms and what to decide before development starts.

## Roles, permissions and why the difference matters

A **permission** is a single allowed action, such as 'view invoices', 'edit customer records' or 'export reports'. A **role** is a named bundle of permissions given to a group of people, such as 'Office staff' or 'Client'.

Users are assigned roles rather than individual permissions. When a new employee starts, you give them the 'Technician' role and they get the right access immediately. When a job changes, you change the role, not dozens of checkboxes.

This approach is called role-based access control. It is the standard for business software because it stays manageable as the team grows.

## Start from job tasks, not screens

The most reliable way to plan roles is to list the people who will use the app and what each actually needs to do in a normal week. For example, a property services company might list:

- **Owner:** see everything, change pricing, manage users, view financial reports.
- **Office manager:** manage customers, schedule jobs, create invoices, view most reports.
- **Field technician:** see assigned jobs, update job status, upload photos, add notes.
- **Bookkeeper:** view and export invoices and payments, no access to customer notes.
- **Client:** see their own jobs, invoices and documents; request new work.

Write this list in plain language before talking to a developer. It will become the backbone of the permission design and will surface surprises early, such as a role that needs one sensitive report but nothing else.

## A typical starting set: admin, staff and client

Most small and mid-sized business apps work well with three broad levels, refined as needed.

### Admin

Admins manage the app itself: users, roles, settings, pricing, integrations. Keep this group small, ideally two people so you are never locked out if one is away. Admin accounts should require two-factor sign-in.

### Staff

Staff do the day-to-day work. Often this level splits into two or three roles by department (office, field, finance). Staff usually see shared business records but may be limited in what they can delete, export or approve.

### Client or external user

Clients, suppliers or partners who log in from outside the business need the tightest rules. They should only ever see records that belong to them, and the app must enforce this on the server for every request. If you are planning a client-facing area, the guide to building a [client portal for your business](/insights/client-portal-for-your-business) covers the experience side.

## What each role should see, not just do

Permissions are not only about actions. Visibility matters as much:

- **Record-level visibility:** can a technician see all jobs or only their own? Can a sales rep see every customer or only their territory?
- **Field-level visibility:** a staff member might see a customer record but not the credit terms or internal notes.
- **Report visibility:** profit margins and payroll figures are often owner-only, even when the underlying records are shared.

Showing people less also makes the app easier to use. A technician with a phone in one hand does not need a menu full of admin options.

## Handling exceptions without chaos

Real businesses have exceptions: a senior technician who also approves quotes, or a bookkeeper covering reception for two weeks. There are a few ways to handle this:

1. **Give the person two roles.** Simple and clear, if the app supports multiple roles per user.
2. **Create a new role.** Fine for a lasting change, but avoid a new role for every individual, or the system becomes impossible to manage.
3. **Temporary access with an end date.** Useful for cover during holidays, and it removes the risk of forgetting to take access away.

Decide with your developer which of these the app should support. Each adds some complexity, so choose what you actually need.

## Audit trails: who changed what

An audit trail records important actions with who did them and when. For permissions specifically, track:

- When a user was added, deactivated or removed.
- When someone's role changed, and who changed it.
- Sensitive actions such as exports, deletions and price changes.

This protects the business and the staff. If a record goes missing, the log shows what happened instead of leaving everyone under suspicion. For more on the wider set of protections, see [web app security basics](/insights/web-app-security-basics).

## Offboarding and access reviews

The riskiest user account is the one belonging to someone who left months ago. Plan for:

- **Deactivating rather than deleting** departed users, so their history stays attached to the records they touched.
- **Single sign-on** with Microsoft 365 or Google Workspace where possible, so turning off their work account also removes app access.
- **A regular access review**, perhaps quarterly, where an owner scans the user list and confirms everyone still needs their role.

## Common mistakes to avoid

- **Making everyone an admin** because it is quicker during setup. This often never gets undone.
- **Relying on hidden buttons.** If the server does not check permissions, a curious user can still reach restricted data.
- **Designing roles around current individuals** ('Sarah's role') instead of jobs. People change jobs; the role should outlast them.
- **Forgetting the client side.** External users are where a permissions mistake becomes a privacy incident, so test their access more carefully than anyone's.
- **Leaving roles out of the first version.** Even a minimum viable product should include basic roles if more than one type of user will log in. The guide to [scoping a web app MVP](/insights/scope-a-web-app-mvp) explains how to keep the first version small without skipping essentials.

## How WebBuzz can help

WebBuzz plans roles and permissions as part of each custom web app, built with Next.js, React, TypeScript and Convex. You get a fixed quote, weekly progress with live preview links, and ownership of the code. Learn more about [web app development](/services/web-app-development) or [get in touch](/contact).`,
    faqs: [
      {
        q: "How many user roles does a small business app need?",
        a: "Usually between three and six. Start with admin, staff and, if relevant, client, then split staff into a few roles only where people genuinely need different access. Too many roles become hard to manage.",
      },
      {
        q: "Can roles be changed after the app is launched?",
        a: "Yes, if the app was designed with roles from the start. A good setup lets an admin adjust which permissions a role includes, or assign users new roles, without a developer. Adding a permission system to an app that was built without one is far more work.",
      },
      {
        q: "What is the difference between hiding a feature and restricting it?",
        a: "Hiding a feature only removes it from the screen. Restricting it means the server refuses the action even if someone finds a way to request it. Both are useful, but only server-side restriction actually protects your data.",
      },
      {
        q: "Should clients and staff use the same app?",
        a: "They can, as long as permissions are strict and tested. Many businesses use one app with a separate client area, which avoids keeping two systems in sync. The client side should be designed and tested with extra care, since mistakes there expose data to outsiders.",
      },
    ],
    service: "web-app-development",
  },
  {
    slug: "aoda-accessibility-for-web-apps",
    title: "AODA and Accessibility for Web Apps in Ontario: A Practical Guide",
    seoTitle: "AODA Accessibility for Web Apps in Ontario",
    summary:
      "A plain-language guide to AODA and WCAG 2.0 Level AA for Ontario web apps: who the rules apply to, what accessible means in practice, and a working checklist.",
    category: "Web apps",
    takeaways: [
      "Ontario's AODA sets web accessibility requirements, based on the WCAG 2.0 Level AA standard, for certain organizations depending on their type and size.",
      "Whether or not the rules apply to you, accessible apps are easier for everyone to use.",
      "Accessibility is far cheaper to build in from the start than to retrofit.",
      "Automated checkers catch only some problems; testing with a keyboard and a screen reader is essential.",
      "This guide is general information, not legal advice: check Ontario's official AODA guidance for your obligations.",
    ],
    body: `Accessibility means people can use your web app regardless of disability, whether they are blind and use a screen reader, cannot use a mouse, have low vision, are colour blind or have a cognitive disability. In Ontario, it is also a legal topic, because the Accessibility for Ontarians with Disabilities Act (AODA) includes requirements for websites and web content.

This guide explains the rules in general terms, what accessible means for a business web app in practice, and a checklist to use with your developer. It is general information, not legal advice. For your specific obligations, refer to the Government of Ontario's official AODA guidance or a qualified advisor.

## What the AODA says about websites, in general terms

The AODA is an Ontario law with standards covering several areas, including information and communications. Under the Integrated Accessibility Standards Regulation, certain organizations must make their websites and web content conform to the Web Content Accessibility Guidelines (WCAG) 2.0, Level AA, with some exceptions.

Who must comply depends on the type and size of the organization. Public sector organizations and larger private and non-profit organizations have website requirements, while smaller organizations may have different or fewer obligations. The rules also distinguish between public websites and other content, and include specific exceptions. Because the details matter, check the current requirements on Ontario's official AODA pages rather than relying on a summary, including this one.

Other provinces have their own accessibility laws at various stages, and federally regulated organizations fall under the Accessible Canada Act.

## Why it matters even if you are not required to comply

Even where the legal requirement does not apply, accessibility is worth building in:

- **More people can use your app.** Customers, staff and partners with disabilities are part of every market.
- **Everyone benefits.** Clear labels, good contrast and keyboard support help people on phones in bright sunlight, older users and anyone working quickly.
- **Your organization may grow** into the requirements, and rebuilding later is expensive.
- **Clients may require it.** Public sector bodies and larger companies often ask suppliers about accessibility.

## What WCAG 2.0 Level AA means in plain terms

WCAG is an international standard organized around four principles. Content should be:

1. **Perceivable:** people can see or hear it in some form, for example images have text descriptions and videos have captions.
2. **Operable:** people can use it with a keyboard or other assistive devices, with enough time and no content that flashes in harmful ways.
3. **Understandable:** text is readable, forms behave predictably and errors are explained.
4. **Robust:** it works with assistive technology such as screen readers.

Level AA is the middle of three levels (A, AA, AAA). It is the level most laws and policies reference. Newer versions of WCAG exist and add further criteria; building to a newer version generally also covers the older one.

## Where web apps get harder than websites

A brochure website is mostly text, images and links. A web app adds interactive pieces that are easy to make inaccessible:

- **Custom controls** such as dropdowns, date pickers and drag-and-drop boards often ignore keyboards and screen readers unless built carefully.
- **Content that updates without a page reload** (a new message, a status change) must be announced to screen reader users, not just shown visually.
- **Complex forms** need clear labels, helpful error messages and a logical order.
- **Data tables and dashboards** need proper structure so a screen reader can read rows and columns, and charts need a text alternative.
- **Pop-up dialogs** must trap and return keyboard focus correctly so users do not get lost behind them.

## A practical checklist for your web app

Use this list when talking to your developer and when testing.

### Keyboard and focus

- Every action can be done with a keyboard alone (Tab, Shift+Tab, Enter, Space, arrow keys).
- The focused element is always clearly visible.
- Focus moves logically, including into and out of dialogs.

### Text, colour and layout

- Text has enough contrast against its background to meet Level AA.
- Colour is never the only way information is shown (for example, a red status also has a word or icon).
- Pages still work when text is enlarged to twice its normal size.

### Forms

- Every field has a visible label connected to it in the code.
- Errors are described in text, next to the field, with a hint on how to fix them.
- Required fields are clearly marked.

### Images, media and structure

- Meaningful images have descriptive alternative text; decorative ones are hidden from screen readers.
- Video has captions; audio has transcripts.
- Headings are used in order to structure each page, and the page language is set.

### Dynamic content

- Status messages and live updates are announced to assistive technology.
- Sessions that time out give a warning and a chance to extend.

## How to test accessibility

Automated tools are a good first pass, but they find only part of the problem. A full check includes:

1. **Automated scans** during development, to catch missing labels and contrast issues early.
2. **Keyboard-only testing:** put the mouse away and complete every main task.
3. **Screen reader testing** with free tools such as NVDA on Windows or VoiceOver on Mac and iPhone.
4. **Zoom testing** at large text sizes and on small screens.
5. **Feedback from real users** with disabilities, where possible, because they find issues no checklist covers.

Keep a short accessibility statement on your site explaining how people can request content in another format or report a problem. Offering accessible formats and communication supports on request is also part of the AODA framework for many organizations.

## Building it in versus fixing it later

Accessibility costs least when it is part of the design from the first screen. Choosing well-built component libraries, setting colours with contrast in mind and planning keyboard behaviour early adds modest effort. Retrofitting a finished app can mean redesigning colours, rewriting custom controls and retesting everything.

If you are planning a new app, put accessibility in the requirements alongside features. Related reading: [questions to ask a web app developer](/insights/questions-to-ask-a-web-app-developer) and [scoping a web app MVP](/insights/scope-a-web-app-mvp).

## How WebBuzz can help

WebBuzz has built websites and web apps for businesses since 2003, with fixed quotes, weekly progress and live preview links so you can test as the project develops. See [website design](/services/website-design) or [get in touch](/contact) to discuss accessibility for your site or app.`,
    faqs: [
      {
        q: "Does the AODA apply to my small business website or app?",
        a: "It depends on your organization's type and size, and the rules contain exceptions. Some organizations have website requirements while others have fewer obligations. Check the Government of Ontario's official AODA guidance or speak with a qualified advisor; this article is not legal advice.",
      },
      {
        q: "What is WCAG 2.0 Level AA?",
        a: "WCAG is an international set of guidelines for accessible web content, and Level AA is its middle level of conformance. It covers things like text alternatives for images, keyboard access, colour contrast and clear form errors. It is the standard the AODA references for websites.",
      },
      {
        q: "Can an accessibility plugin or overlay make my app compliant?",
        a: "Overlays that add a toolbar to a page do not fix underlying problems such as unlabelled fields or controls that ignore the keyboard. Many accessibility specialists advise against relying on them. Real fixes are made in the app's design and code.",
      },
      {
        q: "How do I check whether my existing app is accessible?",
        a: "Start with a free automated scanner, then try completing key tasks with only a keyboard and with a screen reader. Those three checks usually reveal the main issues. For a fuller picture, have someone experienced in accessibility review the app against WCAG Level AA.",
      },
    ],
    service: "website-design",
  },
  {
    slug: "add-ai-features-to-your-web-app",
    title: "Practical AI Features to Add to Your Existing Web App",
    seoTitle: "Add AI Features to Your Web App",
    summary:
      "Practical AI features worth adding to an existing business web app, such as smarter search, summaries, drafting and data extraction, and how to protect privacy.",
    category: "Web apps",
    takeaways: [
      "The most useful AI features remove repetitive reading and typing from tasks your team already does in the app.",
      "Search, summaries, first drafts and data extraction are proven starting points.",
      "AI output should be reviewed by a person wherever a mistake would be costly.",
      "Privacy depends on which provider you use, what data you send and what the contract says about retention and training.",
    ],
    body: `If your business already runs on a custom web app, you do not need a new system to use AI. Large language models (the technology behind AI assistants such as Claude) can be connected to an existing app through an API, a standard way for one piece of software to talk to another. The app sends the AI some text and instructions, and gets back a result to show or save.

The question is which features are actually worth adding. This guide covers the practical ones, how they work in plain terms, what to watch for, and how to handle privacy.

## Start with the friction, not the technology

Good AI features come from noticing where people in your business spend time reading, retyping or searching. Before talking to a developer, list the tasks in your app that make staff sigh:

- Scrolling through long notes to find what happened with a customer.
- Typing the same kind of email or report over and over.
- Copying details from PDFs or emails into form fields.
- Searching for a record when you only remember roughly what it was about.

Each of those maps to one of the features below. If nothing on the list costs real time, AI may not be the right investment yet.

## Smarter search

Traditional search finds exact words. If a customer note says 'leaking faucet' and you search 'dripping tap', it finds nothing. AI search (often called semantic search) matches meaning instead of exact words.

It works by converting each record into a numeric fingerprint of its meaning, called an embedding, and storing those alongside your data. Searches are converted the same way and matched by similarity.

Good uses:

- Finding past jobs, tickets or projects similar to the one in front of you.
- Searching internal documents and procedures in plain language.
- Letting staff ask questions of company knowledge. For a larger version of this idea, see [internal AI knowledge assistants](/insights/internal-ai-knowledge-assistant).

## Summaries

Summaries are one of the most dependable AI features because the AI works only from text you give it. Examples:

- A three-line summary at the top of a long customer history.
- A daily digest of what changed across open projects.
- A summary of a long email thread attached to a support ticket.
- Meeting or call notes turned into action items.

Show summaries alongside a link to the source so staff can check details when it matters.

## Drafting

AI can write a first draft that a person edits and sends:

- Replies to common customer emails, using the customer's record for context.
- Quote descriptions or proposals from a few bullet points.
- Job reports from a technician's short notes and photos.
- Product or listing descriptions.

The key word is draft. Build the feature so a person reviews and approves before anything goes out. That keeps quality and tone under your control, and it means an occasional odd result costs a few seconds instead of a customer relationship.

## Extracting data from documents

Many businesses receive information as PDFs, scanned forms, emails or photos and pay someone to type it into the system. AI can read these and fill in structured fields: supplier, date, amounts and line items from an invoice, or name, address and requirements from an intake form.

This works well, with two conditions. First, show extracted values for a person to confirm, at least until you trust the results for a particular document type. Second, validate the output in code, for example checking that line items add up to the total. The guide on [AI document and invoice processing](/insights/ai-document-and-invoice-processing) goes deeper on this.

## Classification and routing

A quieter but useful feature: let AI label incoming items. It can tag support tickets by topic and urgency, sort leads by type of enquiry, or flag notes that mention a complaint. The labels can then drive simple rules your app already supports, such as assigning a ticket to the right person.

## Data privacy and AI

Sending business data to an AI provider raises fair questions. Work through these with your developer:

- **Which provider and which plan.** Business and API plans from major providers generally offer stronger commitments than consumer apps, including not using your data to train their models by default. Read the actual terms.
- **Data retention.** How long does the provider keep the text you send? Some offer shorter retention or zero-retention options for eligible customers.
- **Where data is processed.** If your clients or contracts require data to stay in Canada, check whether the provider and hosting can meet that.
- **Send only what is needed.** Strip out details the AI does not need for the task, such as health card numbers or banking details.
- **Tell people.** Under Canadian privacy law, including PIPEDA for most private businesses, you are responsible for personal information you hand to service providers. Update your privacy policy to reflect it. This is general information, not legal advice; the Office of the Privacy Commissioner of Canada publishes guidance.

## Accuracy, cost and limits

AI models can produce confident, wrong answers. Reduce the risk by giving the model your own data to work from, asking for structured output that code can check, and keeping people in the loop for anything consequential. See [how to stop AI making things up](/insights/stop-ai-chatbot-making-things-up) for techniques.

Costs are usage-based: you pay the AI provider per amount of text processed, on top of the one-time development work. Summarizing a few hundred records a day is typically modest; processing large documents constantly costs more. Ask your developer to estimate usage and to add limits so a bug cannot run up a surprise bill.

## A sensible way to start

1. Pick one feature tied to a clear, frequent task.
2. Build it with a review step and a way for users to flag bad results.
3. Measure whether it saves time in practice.
4. Expand only once it has earned its place.

## How WebBuzz can help

WebBuzz builds AI features into web apps using Claude and OpenAI models, alongside Next.js, React, TypeScript and Convex. Projects come with a fixed quote, weekly progress with live preview links, and you own the code. See [AI automation](/services/ai-automation) or [get in touch](/contact) to discuss your app.`,
    faqs: [
      {
        q: "Do I need to rebuild my app to add AI features?",
        a: "Usually not. Most AI features connect to an existing app through an API and add a button, a panel or a background task. The main requirement is that your developer can access and change the app's code and data.",
      },
      {
        q: "Will the AI provider train its models on my business data?",
        a: "It depends on the provider and plan. Business and API offerings from major providers generally do not use your data for training by default, but terms differ and can change. Read the current terms and choose a plan that matches your obligations.",
      },
      {
        q: "How much does it cost to run AI features?",
        a: "There are two parts: the one-time work to build the feature, and an ongoing usage fee paid to the AI provider based on how much text is processed. Light use such as short summaries is usually inexpensive, while heavy document processing costs more. Setting usage limits keeps costs predictable.",
      },
      {
        q: "Which AI feature should I add first?",
        a: "Choose the task that happens most often and involves the most reading or retyping. Summaries and drafting with human review are low-risk starting points. Data extraction can save the most time but needs validation and review built in.",
      },
    ],
    service: "ai-automation",
  },
  {
    slug: "migrate-from-access-excel-or-legacy-software",
    title: "Moving Off Access, Excel or Legacy Software to a Web App",
    seoTitle: "Migrate from Access, Excel or Legacy Software",
    summary:
      "How to move a business off Access databases, Excel workbooks or aging software: data cleanup, running both systems in parallel, and planning a calm cutover.",
    category: "Web apps",
    takeaways: [
      "Most of the risk in a migration is in the data and the habits, not in the new software.",
      "Document what the old system really does, including the workarounds nobody wrote down.",
      "Clean data before moving it, and do a trial import early.",
      "A short period of running both systems side by side catches problems before they matter.",
      "Pick a cutover date with a clear rollback plan and keep the old data available read-only.",
    ],
    body: `Plenty of Canadian businesses run on a Microsoft Access database someone built years ago, a set of linked Excel workbooks, or desktop software whose vendor stopped updating it. These systems often work, until the one person who understands them retires, the computer they run on fails, or staff need to use them from a phone or a job site.

Moving to a web app solves those problems, but the move itself is where things can go wrong. This guide explains how to plan a migration so that day-to-day work keeps running. If you are still deciding whether it is time, see [signs you have outgrown spreadsheets](/insights/signs-you-have-outgrown-spreadsheets).

## Why legacy systems become a risk

Common warning signs:

- **Only one person can maintain it.** If they leave, nobody can fix a broken report.
- **It only works on one computer or the office network**, so remote and field staff work from printouts or phone calls.
- **Files get corrupted or overwritten**, especially shared Access databases and workbooks opened by several people.
- **The software is unsupported.** No security updates, no compatibility with new versions of Windows, no vendor to call.
- **Data is copied between systems by hand**, introducing errors.

None of these mean you must switch tomorrow, but each adds risk over time.

## Step 1: document what the old system really does

Old systems carry years of unwritten business rules. Before anything is designed, capture:

- Every screen, report and printout people use, and who uses it.
- Calculations and formulas, especially in Excel, where pricing or commission logic may be buried in cells.
- Workarounds: the colour-coded rows, the 'do not touch' column, the weekly macro someone runs.
- What connects to it: exports to accounting, imports from suppliers, emails sent from it.

Sit with the people who use it daily and watch them work. They will mention steps the owner did not know existed. This list becomes the starting point for the new app's requirements, and also a chance to drop what nobody needs.

## Step 2: decide what to keep, improve and drop

A migration is the best moment to fix old frustrations, but it is also tempting to add everything at once. A useful split:

- **Must match on day one:** the core records and processes the business depends on.
- **Improve now:** things that are clearly broken and cheap to fix in the new design.
- **Later:** good ideas that can wait for a second phase.

Keeping the first release focused shortens the period of running two systems. The guide on [scoping a web app MVP](/insights/scope-a-web-app-mvp) helps with this.

## Step 3: clean the data

Legacy data is almost never as tidy as it looks. Expect:

- **Duplicates:** the same customer entered three ways.
- **Inconsistent formats:** dates as text, phone numbers with and without area codes, provinces spelled out or abbreviated.
- **Free text where structure is needed:** status columns with dozens of slightly different values.
- **Orphan records:** invoices pointing to customers that were deleted.
- **Meaning hidden in formatting:** a highlighted cell that means 'paid'. Colour does not survive an export.

Decide who owns each cleanup decision. A developer can write scripts to merge duplicates or standardize formats, but someone in the business must decide which version of a customer is correct. Some cleanup is best done before export; some is easier during import with rules the developer writes.

## Step 4: map and test the import early

Data mapping means deciding where each old field goes in the new app. Some fields map directly. Others need splitting (a single 'address' cell into street, city and postal code) or combining.

Ask for a trial import early in the project, not the week before launch. Loading real data into the new app quickly reveals missing fields, broken assumptions and edge cases, and lets staff see their own records in the new screens. Repeat the import as the app develops; the final one should be routine.

Keep the import repeatable with scripts rather than manual copying, so it can be run again cleanly on cutover day.

## Step 5: run both systems in parallel

For many businesses, a short parallel run is the safest way to switch. Staff use the new app for real work while the old system stays available, and someone compares results: do the invoices total the same? Does the schedule match?

Options, from most to least cautious:

1. **Full parallel:** enter everything in both systems for a set period. Safest, but double work, so keep it short.
2. **Partial parallel:** one team, location or type of job moves first while others stay on the old system.
3. **Shadow checking:** work happens only in the new app, and the old system is used to cross-check reports for a period.

Agree in advance how long the parallel period lasts and what result counts as success.

## Step 6: plan the cutover

Cutover is the moment the new app becomes the system of record. Plan it like a small event:

- **Pick a quiet time,** such as after month-end or before a slower week.
- **Freeze changes** in the old system, run the final import and verify key totals.
- **Train staff beforehand,** with short sessions focused on their daily tasks, plus a written quick reference.
- **Have a rollback plan:** what happens if something serious goes wrong in the first days.
- **Keep the old data available, read-only,** for lookups and records retention, rather than deleting it.

Expect a few days of questions. Having the developer available during the first week makes a noticeable difference.

## Integrations and the rest of your tools

Legacy systems often feed other tools by export and import. Use the migration to replace manual transfers with direct connections where it makes sense, for example to your accounting system. See [integrating your web app with QuickBooks and other tools](/insights/integrate-your-web-app-with-quickbooks).

## How WebBuzz can help

WebBuzz has been building custom web apps and websites since 2003, and works in Next.js, React, TypeScript and Convex. Migration projects come with a fixed quote, weekly progress with live preview links so staff can try the new app early, and you own the code. See [web app development](/services/web-app-development) or [get in touch](/contact).`,
    faqs: [
      {
        q: "Can my Access database be converted to a web app automatically?",
        a: "The data can usually be exported and imported with scripts, but the forms, reports and business rules need to be rebuilt for the web. Automatic conversion tools rarely produce something maintainable. Treat it as an opportunity to design the app around how the business works now.",
      },
      {
        q: "How long should we run the old and new systems in parallel?",
        a: "Long enough to cover a full cycle of your key processes, such as a billing period or a typical week of jobs, and no longer. Agree the end date and success checks in advance. Long parallel runs wear staff out with double entry.",
      },
      {
        q: "What if our data is a mess?",
        a: "That is normal. Plan time for cleanup, decide who in the business makes the judgement calls, and let the developer automate the repetitive fixes. A trial import early in the project shows how much cleanup is really needed.",
      },
      {
        q: "Should we delete the old system after switching?",
        a: "Not right away. Keep a read-only copy of the old data for lookups and for any records you are required to retain. Once you are confident nothing is needed from it, archive it securely.",
      },
    ],
    service: "web-app-development",
  },
  {
    slug: "accept-payments-in-your-web-app",
    title: "How to Accept Payments in Your Web App: Cards, Subscriptions and Invoices",
    seoTitle: "Accept Payments in Your Web App with Stripe",
    summary:
      "How online payments work in a custom web app: one-time charges, subscriptions and invoices with Stripe, PCI basics in plain terms, and HST considerations.",
    category: "Web apps",
    takeaways: [
      "A payment processor such as Stripe handles the card details, so your app never needs to store card numbers.",
      "Choose the payment model first: one-time payments, subscriptions, invoices or deposits.",
      "Your app must react reliably to payment events, including failures, refunds and disputes.",
      "Sales tax in Canada depends on what you sell and where your customer is, so confirm your setup with an accountant.",
    ],
    body: `Taking payments inside your own web app, rather than emailing invoices and waiting for e-transfers, speeds up cash flow and removes a lot of manual follow-up. It also raises sensible questions: is it safe, what about card security rules, and how is sales tax handled?

This guide explains the main options in plain terms, using Stripe as the example because it is widely used by Canadian businesses and well suited to custom apps. Other processors work in similar ways.

## How online payments work

Three parties are involved:

- **Your web app,** which knows what the customer is buying.
- **The payment processor** (for example Stripe), which collects the card or bank details, talks to the card networks and banks, and deposits the money to your business bank account.
- **The customer's bank or card issuer,** which approves or declines the payment.

The important part for security is that in a well-built integration, card details go directly from the customer's browser to the processor. Your app receives only a confirmation and a reference number. It never sees or stores the full card number.

## Choose your payment model

Before any design work, decide how customers will pay. Most businesses use one or more of these:

### One-time payments

A customer pays for an order, booking or service at checkout. Simple to build and understand.

### Deposits and balances

Common for services and trades: a deposit to confirm a booking or job, and the balance later. Needs the app to track what has been paid and what is owed. Related: [custom online booking systems](/insights/custom-online-booking-system).

### Subscriptions

Recurring charges, monthly or yearly, for memberships, software, service plans or maintenance contracts. Stripe can manage the schedule, retries on failed payments, plan upgrades and cancellations. Your app needs to grant or limit access based on the subscription's status. See [membership sites and online courses](/insights/membership-site-and-online-courses) for a common example.

### Invoices

For business customers who pay on terms. The app creates an invoice, the processor emails it with a payment link, and the invoice is marked paid automatically when the money arrives. Many B2B customers still prefer bank transfers; processors can support some bank payment methods too.

### Saved payment methods

With the customer's permission, the processor can store a card or bank account (on its side, not yours) so future charges need no re-entry. Useful for repeat service customers.

## PCI compliance in plain terms

PCI DSS (the Payment Card Industry Data Security Standard) is a set of security rules from the card networks for anyone who handles card payments. It is a contractual requirement through your processor, not a government law.

The amount of work it creates depends mostly on whether card data touches your systems:

- **Using the processor's hosted checkout page or secure embedded fields** keeps card numbers off your servers. This significantly reduces your compliance burden, typically to a short self-assessment questionnaire.
- **Collecting card numbers in your own forms and sending them yourself** puts your whole system in scope and adds a great deal of security work. There is rarely a good reason for a small business to do this.

Never let staff write down card numbers or ask customers to email them. If someone needs to take a payment by phone, use the processor's tools for that.

## What your app needs to handle

Taking a payment is the easy part. A reliable payment feature also handles what happens around it:

- **Payment confirmations through webhooks.** A webhook is a message the processor sends your app when something happens, such as 'payment succeeded'. The app should update orders based on these messages, not on whether the customer's browser reached the thank-you page.
- **Failed payments,** including retries for subscriptions and clear emails asking the customer to update their card.
- **Refunds and partial refunds,** ideally started from your admin screens.
- **Disputes (chargebacks),** when a customer challenges a charge with their bank. You will need records showing what was bought and delivered.
- **Receipts** with your business details and tax information.
- **Reconciliation:** matching payouts in your bank account to individual payments, usually by connecting to your accounting system. See [integrating your web app with QuickBooks](/insights/integrate-your-web-app-with-quickbooks).

## Sales tax and HST considerations

Canadian sales tax depends on what you sell and where your customer is located. Ontario uses HST, a single harmonized tax. Other provinces use GST, GST plus a separate provincial tax, or HST at different rates. Some goods and services are taxed differently or are exempt, and selling to customers outside Canada has its own rules.

For your app, that means:

- Capture the customer's location (usually a billing or service address) at checkout.
- Store the tax rate and amount applied to each transaction, not just the total.
- Show your GST/HST registration number on invoices and receipts where required.
- Decide whether prices are shown before or after tax.

Stripe offers optional tax calculation tools that can help, but they must be configured to match your registrations. This is general information, not tax advice: confirm the setup with your accountant and refer to the Canada Revenue Agency for official guidance.

## Fees and trade-offs

Processors charge a fee per transaction, usually a percentage plus a small fixed amount, with extra fees for some features and international cards. Check current pricing on the processor's site. Costs to weigh:

- Processor fees versus the time saved chasing payments.
- Hosted checkout (quicker to build, less control over look) versus embedded payment fields (more custom, a little more work).
- Building subscription logic yourself versus using the processor's billing tools (almost always use theirs).

## How WebBuzz can help

WebBuzz builds payment features into custom web apps with Stripe, alongside Next.js, React, TypeScript and Convex. You receive a fixed quote, weekly progress with live preview links, and full ownership of the code. Learn about [web app development](/services/web-app-development) or [get in touch](/contact).`,
    faqs: [
      {
        q: "Is it safe to take card payments in a custom web app?",
        a: "Yes, when the app uses the processor's secure checkout or payment fields so card details go straight to the processor. Your app stores only a reference, not the card number. This is the standard approach and greatly reduces security risk.",
      },
      {
        q: "Do I need to be PCI compliant if I use Stripe?",
        a: "Yes, every business accepting cards has PCI obligations, but using Stripe's hosted or embedded payment tools keeps them light, usually a self-assessment questionnaire. Collecting card numbers in your own forms would make compliance much harder.",
      },
      {
        q: "Can my web app charge HST automatically?",
        a: "The app can calculate and record tax based on the customer's location and your rules, and Stripe offers optional tax tools. The correct setup depends on what you sell and your registrations, so confirm it with an accountant.",
      },
      {
        q: "Can customers pay invoices online from my app?",
        a: "Yes. The app can create invoices through the processor, which emails the customer a payment link. When they pay, the processor notifies your app and the invoice is marked paid automatically.",
      },
    ],
    service: "web-app-development",
  },
  {
    slug: "real-time-web-apps",
    title: "Real-Time Web Apps: What They Are and When Your Business Needs One",
    seoTitle: "Real-Time Web Apps Explained",
    summary:
      "What real-time means in a web app (live updates without refreshing), where it helps such as dispatch, dashboards and collaboration, and when it is not needed.",
    category: "Web apps",
    takeaways: [
      "A real-time web app updates on everyone's screen as soon as data changes, with no refresh button.",
      "It matters most where several people act on the same information at once: dispatch, scheduling, live dashboards and shared editing.",
      "Modern tools make real-time far easier to build than it once was, but it still needs careful design for conflicts and poor connections.",
      "Not every screen needs to be live, and a good design chooses where it adds value.",
    ],
    body: `In most older business software, what you see on screen is a snapshot from the moment the page loaded. If a colleague changes something, you do not find out until you refresh. In a real-time web app, changes appear for everyone as they happen: a job moves to 'in progress' on the dispatcher's board the moment the technician taps the button.

That sounds like a small difference, but for some kinds of work it changes how a team operates. This guide explains what real-time means in practice, where it helps, where it does not, and what to ask when planning one.

## What 'real-time' means in a web app

In everyday business software, real-time means:

- **Live updates without refreshing.** When data changes, every screen showing it updates within moments.
- **Shared state.** Everyone looking at the same board, list or record sees the same version.
- **Instant feedback.** Your own actions show immediately, even before the server has fully confirmed them, then settle into place.

It does not usually mean split-second precision as in stock trading or video games. For most businesses, 'within a second or so' is what matters.

## How it works, briefly

A traditional page asks the server for data once. A real-time app keeps an open connection between each user's browser and the server. When data changes, the server pushes the update down that connection to everyone who needs it.

Building this used to involve a lot of custom plumbing. Modern backend platforms, such as Convex, have live updates built in: the app declares what data a screen shows, and the platform keeps it current automatically. That has made real-time features practical for small business apps, not just large tech companies.

## Where real-time helps most

### Dispatch and field service

A dispatcher assigns jobs while technicians update statuses from their phones. With live updates, the board always reflects reality: who is on site, who is finished, which jobs are waiting. Without it, people phone each other to check. See [job tracking apps for trades](/insights/job-tracking-app-for-trades).

### Scheduling and bookings

When two staff members book the same time slot at once, a live system shows the slot as taken immediately and prevents a double booking. Customers booking online see current availability.

### Live dashboards

Sales, orders, production or support queues displayed on a screen in the office or on managers' phones, updating as work happens. The value is in spotting problems while there is still time to act. Related: [business dashboard web apps](/insights/business-dashboard-web-app).

### Collaboration

Several people editing the same quote, checklist, project plan or document, seeing each other's changes and comments as they go, without overwriting each other's work.

### Messaging and notifications

Internal chat, customer messages in a portal, and alerts such as 'new order received' or 'stock is low'.

### Inventory and orders

When stock levels update instantly across the warehouse, the front counter and the online store, staff stop selling what you no longer have. See [inventory management web apps](/insights/inventory-management-web-app).

## Where real-time is not worth it

Live updates add value only where information changes often and several people act on it. They add little to:

- Settings pages and rarely changed records.
- Monthly reports and historical analysis.
- Single-user tools where nobody else is changing the data.

A good design makes the busy, shared screens live and keeps the rest simple.

A middle option also exists: refreshing a screen automatically every minute or so. For a lobby display or a list that changes a few times a day, that can be enough, and it is simpler to build. The difference shows up when people act on the information, because a minute-old view is exactly when two staff members claim the same job.

## Design questions to plan for

Real-time brings a few questions that a standard app can skip. Raise them early.

### Conflicts

What happens if two people edit the same record at once? Options include last save wins (simple, sometimes risky), locking a record while someone edits it, or merging changes field by field. The right answer depends on the data. A job status is fine with last save wins; a price on a quote may need a warning.

### Poor connections

Technicians in basements and rural areas lose signal. Decide whether the app should show a clear 'offline' indicator, queue changes and send them later, or simply block editing until the connection returns. True offline support adds noticeable complexity, so include it only where needed.

### Avoiding distraction

Screens that change constantly can be disorienting. Highlight what changed, avoid moving items under someone's cursor, and consider a 'new updates' notice for long lists rather than reshuffling them.

### Permissions

Live updates must respect permissions just as page loads do. A client portal should never receive updates about other clients' records, even briefly. See [user roles and permissions](/insights/user-roles-and-permissions).

## Cost and performance considerations

Real-time apps keep connections open and send more small messages than a traditional app. With modern platforms, this is efficient for typical small and mid-sized business use. Costs grow with the number of active users and how often data changes, so mention expected usage (number of staff, number of customers logging in, how busy the busiest hour is) when getting a quote. Live dashboards on wall screens that run all day are worth mentioning specifically.

## Questions to ask a developer

- Which screens will update live, and which will not?
- How are editing conflicts handled?
- What does a user see when their connection drops?
- How are permissions enforced on live updates?
- How will hosting costs change as more people use the app?

## How WebBuzz can help

WebBuzz builds real-time web apps with Next.js, React, TypeScript and Convex, hosted on Vercel. Every project has a fixed quote, weekly progress with live preview links you can try with your team, and you own the code. See [web app development](/services/web-app-development) or [get in touch](/contact).`,
    faqs: [
      {
        q: "What is a real-time web app?",
        a: "It is a web app where changes made by one person appear on everyone else's screen almost immediately, without anyone refreshing the page. It is useful wherever several people work on the same information at the same time.",
      },
      {
        q: "Is a real-time app more expensive to build?",
        a: "Less than it used to be, because modern backend platforms include live updates as a standard feature. Extra cost comes from design decisions around conflicts, offline use and permissions, so the more complex those needs are, the more work is involved.",
      },
      {
        q: "Does a real-time app work on phones?",
        a: "Yes. A real-time web app works in mobile browsers, and live updates are especially useful for field staff. Plan for patchy connections so users know when they are offline and their changes are not lost.",
      },
      {
        q: "Do all parts of my app need to be real-time?",
        a: "No. Make the busy shared screens live, such as dispatch boards, queues and dashboards, and keep settings, reports and rarely changed records simple. A good design focuses real-time where it changes how people work.",
      },
    ],
    service: "web-app-development",
  },
  {
    slug: "turn-your-idea-into-a-saas",
    title: "Turning an Internal Tool or Idea into a SaaS Product: A Small Business Guide",
    seoTitle: "Turn Your Idea or Internal Tool into a SaaS",
    summary:
      "Steps for a small business turning an internal tool or idea into a SaaS product: validating demand, building an MVP, pricing, multi-tenant basics and support.",
    category: "Web apps",
    takeaways: [
      "An internal tool that works for you is a starting point, not proof that others will pay for it.",
      "Validate demand with real conversations and pre-commitments before building more.",
      "A SaaS product needs multi-tenant design so each customer's data stays separate.",
      "Pricing, onboarding, billing and support are as much work as the software itself.",
      "Plan for running a second business, not just launching a feature.",
    ],
    body: `Many software products start as a tool a business built for itself. A contractor builds a quoting app, a clinic builds an intake system, a distributor builds an ordering portal. Then a peer asks, 'Could we use that?', and the idea of selling it as a SaaS product appears.

SaaS (software as a service) means customers pay a recurring fee to use software over the internet instead of buying and installing it. It can become a valuable second revenue stream, but it is also a different business with its own demands. This guide walks through the steps in a practical order.

## Step 1: be honest about what you have

An internal tool fits your business exactly because it was built around your processes, your staff and your data. Other businesses will differ in ways that seem small but are not: different tax setups, different job types, different approval steps, different integrations.

Before going further, ask:

- Which parts of the tool solve a problem common to your industry, and which are specific to you?
- Was it built so that it could hold more than one company's data? Most internal tools were not.
- Who maintains it now, and could they support paying customers?

It is common for the product to share the idea and the know-how of the internal tool, but much of the code to be reworked.

## Step 2: validate demand before you build more

Validation means gathering evidence that other businesses have the problem, care enough to pay, and would choose your solution. Ways to do it without big spending:

- **Talk to potential customers,** ideally a dozen or more outside your circle of friends. Ask how they handle the problem today and what it costs them in time or mistakes. Listen more than you pitch.
- **Show, don't describe.** A demo of your internal tool or clickable mock-ups gets far more honest reactions than an explanation.
- **Ask for commitment.** Interest is cheap. A paid pilot, a deposit or a signed letter of intent is evidence.
- **Check alternatives.** If established products already exist, find out what customers dislike about them. That gap is your positioning.

If conversations keep revealing different problems from the one you planned to solve, that is useful too.

## Step 3: define a focused MVP

An MVP (minimum viable product) is the smallest version that delivers real value to a paying customer. For a SaaS product it usually includes:

- The core workflow that solves the main problem.
- Sign-up, sign-in and basic account settings.
- Roles for the customer's own users (see [user roles and permissions](/insights/user-roles-and-permissions)).
- Billing.
- A simple admin area for you to manage customers.

Leave out features that only one prospect asked for. The guide on [scoping a web app MVP](/insights/scope-a-web-app-mvp) covers this in detail.

## Step 4: understand multi-tenant basics

A tenant is one customer organization. Multi-tenant means one copy of the app serves many customers, with each one's data kept separate. It is how almost all SaaS products work, and it is the biggest technical difference from an internal tool.

What it involves:

- **Every record belongs to a tenant,** and every query is filtered by it. A mistake here would show one customer another customer's data, which is the most serious kind of SaaS bug.
- **Per-tenant settings** such as company name, logo, tax setup and preferences.
- **Users who belong to one or more tenants,** with roles inside each.
- **Sign-up and onboarding** that creates a new tenant cleanly.
- **Limits and plans** that switch features on or off per tenant.

Converting a single-company app to multi-tenant after the fact touches nearly every part of it, which is why it often makes sense to build the product version fresh, reusing what you learned.

## Step 5: choose a pricing model

Common SaaS pricing models:

- **Flat monthly fee:** simple to explain, but the same price for tiny and large customers.
- **Per user (per seat):** grows with the customer's team; can discourage adding users.
- **Tiered plans:** for example Basic, Standard and Pro, with more features or limits at each level. The most common approach.
- **Usage-based:** charges based on jobs, orders or documents processed. Fair, but less predictable for customers.
- **Free trial or free tier:** lowers the barrier to trying, but needs a clear path to paying.

Price based on the value to the customer (time saved, errors avoided) rather than your costs. Annual plans with a discount help cash flow. Expect to adjust pricing as you learn. Recurring billing, upgrades, failed payments and tax all need handling; see [accepting payments in your web app](/insights/accept-payments-in-your-web-app).

## Step 6: plan for support, onboarding and operations

The software is only part of a SaaS business. Customers also need:

- **Onboarding:** guided setup, data import and a short getting-started guide. Many SaaS customers leave in the first weeks because setup was confusing.
- **Support:** a way to ask for help, and someone responsible for answering. Decide your response times and hours.
- **Help content:** short articles and videos for common questions.
- **Reliability:** monitoring, backups and an update process that does not disrupt customers.
- **Terms and privacy:** terms of service, a privacy policy and clarity on who owns customer data. In Canada, PIPEDA and some provincial laws apply to personal information; get legal advice for your situation.

## Step 7: launch small and learn

Start with a handful of pilot customers who get a good price in exchange for feedback and patience. Watch how they actually use the product, fix what confuses them, and only then market more widely. Track sign-ups, how many customers become active users, and how many cancel, and talk to the ones who leave.

## Keeping your own business running

A common risk is the product absorbing the time and attention the original business depends on. Decide early who owns the product, how much time and money you will put in before it must pay for itself, and whether it should eventually become a separate company. Also confirm that you own the code of the internal tool before building on it; see [who owns your web app code](/insights/who-owns-your-web-app-code).

## How WebBuzz can help

WebBuzz builds custom web apps and SaaS products with Next.js, React, TypeScript, Convex, Vercel and Stripe. You get a fixed quote, weekly progress with live preview links to show pilot customers, and you own the code. See [web app development](/services/web-app-development) or [get in touch](/contact).`,
    faqs: [
      {
        q: "Can I sell the internal tool we already built?",
        a: "Possibly, but most internal tools need significant changes first, particularly to keep each customer's data separate and to handle sign-up and billing. Validate demand before investing, and confirm you own the code and have the rights to sell it.",
      },
      {
        q: "What does multi-tenant mean?",
        a: "It means one copy of the software serves many customer organizations, with each one's data kept strictly separate. It is the standard design for SaaS products and needs to be planned into the data structure from the start.",
      },
      {
        q: "How should I price a new SaaS product?",
        a: "Start from the value the product creates for customers, such as time saved or errors prevented, and compare with alternatives they use today. Tiered plans are the most common model. Expect to adjust prices after learning from your first customers.",
      },
      {
        q: "How do I know if there is enough demand?",
        a: "Talk to potential customers outside your network, show them a working demo, and ask for a commitment such as a paid pilot or deposit. Paying pilot customers are much stronger evidence than enthusiasm in conversation.",
      },
    ],
    service: "web-app-development",
  },
  {
    slug: "integrate-your-web-app-with-quickbooks",
    title: "Integrating Your Web App with QuickBooks, Xero and Other Business Tools",
    seoTitle: "Integrate Your Web App with QuickBooks or Xero",
    summary:
      "How to connect a custom web app to QuickBooks, Xero and other tools: how APIs work, choosing which way data syncs, matching records and handling errors.",
    category: "Web apps",
    takeaways: [
      "Integrations use APIs, official ways for one system to send and receive data from another.",
      "For every type of data, decide which system is the source of truth and which way it flows.",
      "Matching records such as customers, items and tax codes is where most of the planning goes.",
      "Errors will happen, so the app needs to log them, retry where safe and tell a person when something needs attention.",
    ],
    body: `If your web app creates invoices, records payments or tracks customers, someone probably retypes some of that information into your accounting system. Connecting the two removes that double entry, reduces errors and gives your bookkeeper or accountant up-to-date figures without waiting for exports.

This guide explains how integrations with accounting software such as QuickBooks Online and Xero work, the decisions to make before building one, and how to keep it reliable. The same principles apply to connecting with other tools such as a CRM, email marketing or calendar.

## How integrations work: APIs in plain terms

An API (application programming interface) is an official, documented way for one system to exchange data with another. QuickBooks Online, Xero, Stripe, HubSpot, Google Calendar and Microsoft 365 all provide APIs.

A typical connection works like this:

1. Someone with access to the accounting account approves the connection, through a sign-in screen from QuickBooks or Xero. Your app never sees their password; it receives a secure access token (a revocable digital key).
2. When something happens in your app, such as an invoice being finalized, the app sends the details to the accounting system through the API.
3. The accounting system can also notify your app when things change on its side, using webhooks (automatic messages sent when an event happens), or your app can check for changes on a schedule.

Note that some accounting products and plans differ in what their APIs allow, and desktop versions of accounting software often have more limited connection options than the online versions.

## Decide what data moves, and in which direction

This is the most important decision. For each type of data, choose a **source of truth**: the system where it is created and maintained.

Common patterns:

- **Invoices: app to accounting.** The app creates invoices from jobs, orders or bookings and sends them to QuickBooks or Xero.
- **Payments: accounting or processor to app.** When an invoice is paid (online or recorded by the bookkeeper), the app is updated so staff see the status.
- **Customers: one place only.** Either the app or the accounting system owns customer details, and the other receives updates. If both can edit, decide which wins when they disagree.
- **Products and services: often accounting to app,** so item names, income accounts and tax codes stay consistent.

One-way sync is simpler and more predictable. Two-way sync is sometimes needed, but it needs clear rules for conflicts and more testing.

## Matching records and accounting details

Most integration work is mapping: making sure each thing in your app corresponds to the right thing in accounting.

- **Customers:** matched by a stored ID, not by name, since names change and duplicates exist.
- **Items and accounts:** each service or product type in the app maps to an item and income account in your chart of accounts.
- **Tax codes:** HST, GST and exempt items must map to the right tax codes in your accounting system. Agree these with your accountant.
- **Classes, locations or tracking categories** if you use them for reporting by department or branch.
- **Rounding and totals:** the app and the accounting system should calculate tax and totals the same way so amounts match to the cent.

Involve your bookkeeper or accountant in these decisions. They know how the books are organized and will catch mismatches early.

## When data should sync

Options include:

- **Immediately,** when an event happens. Best for invoices and payments people need to see quickly.
- **In batches** on a schedule, such as nightly. Simpler and fine for reporting data.
- **On approval,** where a person reviews and clicks to send. Useful while you build trust in the integration, or where a manager should check invoices first.

## Error handling: plan for things to go wrong

Integrations fail occasionally: the accounting connection expires, a customer was deleted on one side, a tax code changed, or the other service is briefly unavailable. A reliable integration:

- **Logs every sync** with what was sent and what came back.
- **Retries automatically** for temporary problems, without creating duplicates. Each record should carry an ID so resending it updates rather than duplicates.
- **Flags problems for a person** with a clear explanation, for example 'Invoice 1042 could not sync: customer not found in QuickBooks'.
- **Shows sync status** on records, so staff know whether an invoice has reached accounting.
- **Alerts someone** if the connection itself is disconnected, since access tokens can expire or be revoked.

Without these, problems are discovered at month-end when totals do not match, which is the most expensive time to find them.

## Beyond accounting

The same approach applies to other connections a business app often needs:

- **Payment processors** such as Stripe, see [accepting payments in your web app](/insights/accept-payments-in-your-web-app).
- **CRMs** such as HubSpot, for leads and customer history.
- **Calendars** in Google Calendar or Microsoft 365, for bookings and job schedules.
- **E-commerce platforms** such as Shopify, for orders and inventory.

Each has its own API, limits and quirks, but the questions are the same: source of truth, direction, mapping, timing and error handling. If you are weighing a custom system against an existing one, see [custom CRM versus off-the-shelf](/insights/custom-crm-vs-off-the-shelf).

## Maintenance and change

Accounting providers update their APIs over time and occasionally retire older versions. Integrations need periodic attention, which should be part of your maintenance arrangement. Keep a short document describing what syncs, in which direction and how errors are handled, so your bookkeeper and any future developer understand it.

## How WebBuzz can help

WebBuzz builds custom web apps that connect to accounting and business tools, using Next.js, React, TypeScript and Convex. You get a fixed quote, weekly progress with live preview links, and full ownership of the code. Learn about [web app development](/services/web-app-development) or [get in touch](/contact).`,
    faqs: [
      {
        q: "Can a custom web app connect to QuickBooks?",
        a: "Yes, QuickBooks Online provides an API that custom apps can use to create invoices, customers and payments and to read accounting data. Someone with access to the QuickBooks account approves the connection. Desktop versions have more limited options.",
      },
      {
        q: "Should data sync one way or two ways?",
        a: "One-way sync is simpler and more reliable, and it covers most needs, such as sending invoices from the app to accounting. Two-way sync is useful when both systems update the same data, but it needs clear rules about which change wins.",
      },
      {
        q: "What happens if the integration fails?",
        a: "A well-built integration logs the failure, retries temporary problems automatically and alerts a person when something needs fixing. Staff should be able to see which records have synced and which have not.",
      },
      {
        q: "Is it secure to connect my accounting system to a web app?",
        a: "Yes, when the official API and sign-in approval flow are used. Your app receives a revocable access token rather than your password, and you can disconnect it from the accounting side at any time. The token should be stored securely and given only the access it needs.",
      },
    ],
    service: "web-app-development",
  },
];
