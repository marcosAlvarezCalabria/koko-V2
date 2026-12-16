# Express alterations: launch and Google handoff

Prepared on 16 December 2026. All website changes are on `codex/koko-v3-staging`.
Cloudflare production and `main` must remain unchanged until Marcos approves publication.

## Prepared on the website

- Preview: https://koko-staging.netlify.app/express-alterations-galway/
- Intended public URL after approval: https://kokoatelier.ie/express-alterations-galway/
- Dedicated title, H1 and description for express alterations in Galway.
- Confirmed 10% surcharge, contact instructions, local address and practical FAQs.
- No guaranteed same-day or 24–48-hour turnaround; availability and timing require assessment.
- Homepage express section links to the new page. Existing service pages include it in their related-service navigation.
- Production-domain canonical URL and inclusion in the XML sitemap.
- Existing business structured data retained; no invented reviews, ratings or fixed service price.
- Netlify staging retains `X-Robots-Tag: noindex, nofollow` deliberately.

## Google Business Profile: owner actions

Open the verified Koko Atelier profile using the account that manages it. In **Edit services**, add or update the following service (if the services editor is available for the profile).

**Service name**

```text
Express clothing alterations
```

**Service description**

```text
Need your garment sooner? Ask Koko Atelier about express clothing alterations at Unit 10, Corbett Court Shopping Centre, Galway. A 10% surcharge applies. Availability, final price and collection time are confirmed after assessment. Contact us with your garment details and deadline before visiting.
```

The 10% surcharge belongs in the description, not in a currency price field. Do not enter €10 as the service price. Keep the genuine business name unchanged.

Upload the supplied sign photo: `public/images/services/express-service.webp`.
Check that the profile's phone, address, category and special holiday hours match the business. The last working day is 24 December 2026; the atelier is closed 25 December–7 January and reopens 8 January 2027.

After the public URL works, an optional Google update can use this text, the sign photo and a Learn more link to the public URL:

```text
Need an alteration before an event or trip? Ask about express clothing alterations at Koko Atelier in Corbett Court, Galway. Express service carries a 10% surcharge and is subject to availability. Contact us with your garment details and deadline so we can confirm the collection time and price.
```

Do not link the Google profile to Netlify staging. Do not post the new public URL before it is deployed. Nothing has been posted to Google by this change.

## Before production publication

1. Marcos reviews the staging page and explicitly approves the production release.
2. Confirm any specific turnaround promise with Liudmyla. The prepared copy deliberately does not promise a fixed turnaround.
3. Use the existing Cloudflare production release workflow. Do not change the Netlify staging indexing restriction.
4. Verify the public page returns 200, has the correct title and self-canonical URL, and has no `noindex` meta tag or `X-Robots-Tag` header.
5. Check the homepage and guide prices both show the agreed 10% surcharge. The public version inspected on 16 December still showed the old 20% surcharge.
6. Verify https://kokoatelier.ie/sitemap.xml contains the new public URL and https://kokoatelier.ie/robots.txt permits Google Search crawling.

## Search Console: owner actions after publication

1. Select the property covering `kokoatelier.ie`.
2. Inspect `https://kokoatelier.ie/express-alterations-galway/`, run the live URL test, and request indexing once the test succeeds. Inspect the updated homepage as well.
3. Check that the sitemap is submitted and processed successfully; submit `https://kokoatelier.ie/sitemap.xml` if it is missing.
4. Record the publication date. Review the Performance report for the new page and relevant queries such as `express alterations Galway` and `urgent alterations Galway`.
5. Compare complete reporting periods (for example 28 days), including impressions, clicks, CTR and average position. Search Console covers website search performance; Google Business Profile performance covers profile interactions in Search and Maps.

No Search Console or Google Business Profile account was connected for this work, so there is no verified baseline or indexing request. Crawl requests can take days or weeks and do not guarantee indexing or a particular ranking.

## References

- Google service editor: https://support.google.com/business/answer/9455399?hl=en
- Google local ranking: https://support.google.com/business/answer/7091?hl=en
- Request recrawling: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
