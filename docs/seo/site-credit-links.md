# Site credit links ("Built by WebBuzz") and our own sites

Last reviewed: 2026-12-27

## The rule

Every site we build, host or own may carry a credit link to webbuzz.ca. It must follow these rules:

1. **`rel="nofollow"`** on the credit link (use `rel="sponsored"` if the client got a discount for the credit).
2. **Brand anchor text only.** Use "Website by WebBuzz" or "Hosted by WebBuzz". Never use keyword anchors like "Web Design Kitchener".
3. **Footer only, once per page.** No hidden links, no links in widgets or embeds, and no links forced on clients by contract. Clients can remove the credit.
4. **Point at the homepage or `/work`.** Don't point it at service pages to push their rankings.

```html
<a href="https://webbuzz.ca/?utm_source=CLIENTDOMAIN&utm_medium=referral&utm_campaign=site-credit"
   rel="nofollow">Website by WebBuzz</a>
```

The UTM tags let Analytics show how many visitors and enquiries each credit link brings in. Don't put UTM URLs in the sitemap or in canonical tags.

## Why

- Google's spam policies list *"Widely distributed links in the footers or templates of various sites"* as link spam. They also list *excessive link exchanges* and *links required by contracts or terms of service*: https://developers.google.com/search/docs/essentials/spam-policies
- Google's guidance on credit links (Lizzi Sassman, SEO office hours, Feb 2023): if you control the link, add nofollow and keep the anchor text reasonable: https://www.seroundtable.com/google-sitewide-credit-links-footer-links-34828.html
- How to qualify outbound links: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links

Followed sitewide credit links mostly get ignored. At worst they draw a manual action, and that can hit webbuzz.ca and the client site together. The credit link earns its value from people who click it, from brand mentions (which AI answer engines pick up) and from crawl discovery. Ranking credit isn't part of that value.

## Where the real authority comes from

- **Editorial links pointing at a specific page.** A case study on our site (`/work/...`) is worth linking to. Clients, partners, local press, chambers of commerce, the University of Waterloo and Communitech ecosystems, and tech stack partner directories (Vercel, Convex, Shopify experts) are good places to earn links from.
- **Our own sites linking to us when it makes sense.** An "About / Technology" page that explains how the site was built and links to the matching case study is fine. Keep it to one natural link, not a link on every page.
- **Our portfolio (`/work`) linking out to live projects.** Leave these links followed. They're single editorial links, and readers can use them to check our work.
