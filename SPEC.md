# Wedding Invitation and Event Website Specification

## 1. Purpose

Build a mobile-first wedding website for guests to:

- View wedding invitation information.
- Find the schedule and location of the wedding events.
- View the wedding photo album.
- Share the website easily with family and friends.

The first release will be deployed as a static website on GitHub Pages. The app must work well on mobile phones and desktop computers.
The app must display content in Vietnamese, English, and French.

## 2. Target Devices and Browsers

- Primary target: modern mobile browsers (Safari on iOS and Chrome on Android).
- Secondary target: tablet and desktop browsers.
- Supported browsers: latest two major versions of Chrome, Safari, Firefox, and Edge.
- Minimum viewport width: 320 px.

## 3. Goals and Non-Goals

### Goals

- Clear, elegant, and easy-to-use wedding invitation experience.
- Fast loading on mobile networks.
- Responsive layout for all supported screen sizes.
- Static hosting with no server required.
- Easy replacement of text, dates, locations, and photos.
- Shareable URL and social preview image.
- Complete language switching among Vietnamese, English, and French.

### Non-Goals for the First Release

- Guest login or account management.
- Backend database.
- Payment processing.
- Live streaming.
- Chat or comment system.
- Server-side RSVP storage.

An RSVP interaction may be included only if a static form service or a separately provided backend is supplied. It must not be represented as a fully working RSVP feature unless the submission destination is configured.

## 4. Information Architecture

The app should contain these sections:

1. **Invitation Hero**
   - Couple names.
   - Wedding date.
   - Short welcome message.
   - Primary call-to-action to view the event schedule.

2. **Wedding Schedule**
   - Date and time for each event.
   - Event name.
   - Venue name.
   - Address.
   - Optional directions or map link.

3. **Couple Story**
   - Short introduction to the couple.
   - Optional couple photo.
   - Optional engagement or relationship milestones.

4. **Photo Album**
   - Responsive photo grid or carousel.
   - Fullscreen/lightbox photo viewing.
   - Accessible captions and navigation.

5. **Venue Information**
   - Ceremony and/or reception locations.
   - Address.
   - Link to Google Maps or another map provider.
   - Optional parking and transportation guidance.

6. **Guest Information**
   - Dress code, if applicable.
   - Contact person and phone number.
   - Gift or wish guidance, if the couple wants to include it.

7. **Footer**
   - Couple names.
   - Wedding date.
   - Optional copyright or thank-you message.

Optional future sections:

- RSVP.
- Guestbook.
- Live stream.
- Countdown.
- Additional language support beyond Vietnamese, English, and French.
- Digital gift contribution.

## 5. Functional Requirements

### 5.1 Invitation Hero

- Display the couple names prominently.
- Display the wedding date in a configurable format.
- Display the short invitation message.
- Provide a clear link or button to the schedule.

### 5.2 Schedule

- Render events from structured app data rather than duplicated hard-coded markup.
- Support at least two events.
- Support event date, start time, end time, title, venue, address, and optional notes.
- If a map link is configured, open it in a new browser tab.

### 5.3 Album

- Load as a grid optimized for a mobile viewport.
- Support tapping an image to open a lightbox.
- Support swipe or next/previous controls in the lightbox.
- Close the lightbox with a close button, Escape key, or outside tap.
- Support lazy loading of photos.
- Use descriptive alternative text for every photo.

### 5.4 Navigation

- Use a compact mobile navigation or a visible section link list.
- Highlight the current section where practical.
- Ensure all controls have a minimum touch target of 44 x 44 CSS pixels.
- Support keyboard focus and visible focus indicators.

### 5.5 Sharing

- Provide an Open Graph preview title, description, and image.
- Provide a Twitter/X card preview.
- The social preview image must work with an absolute URL in production.
- The website title and description must be configurable.

### 5.6 Language Selection

- Release 1 must provide Vietnamese (VI), English (EN), and French (FR).
- Provide a visible language selector in the header or navigation area on both mobile and desktop.
- The selector must support text labels or recognizable locale codes: `VI`, `EN`, and `FR`.
- Switching languages must update all user-facing interface text, invitation content, schedule, venue information, guest information, buttons, navigation, album captions, and social sharing metadata.
- The selected language must persist across page reloads using local storage.
- The app must detect and use the guest's browser language as the initial language when one of the three supported locales is available.
- If no supported browser locale is available, default to Vietnamese.
- Keep the visitor on the same page section when changing language.
- The app must not show mixed-language content within a single active locale.
- Date, time, address, dress code, and map labels must follow the active language where applicable.
- Form labels and validation messages, if forms are added, must be available in all three languages.

### 5.7 Optional RSVP

RSVP is not required for release 1. If included, the spec must define:

- Required and optional fields.
- Submission provider.
- Privacy notice.
- Success, validation, loading, and error states.
- Confirmation behavior.
- Guest count and attendance rules.

Static hosting must not expose private contact or API credentials.

## 6. User Experience Requirements

- Mobile-first layout.
- One-column mobile layout with a clear reading order.
- Desktop layout may expand into a maximum-width centered page.
- Use warm, elegant, and readable typography.
- Avoid small text; body text should be at least 16 px on mobile.
- Respect system reduced-motion preferences.
- Begin scrolling down slowly from the current position after a short delay, including after a reload restores a scroll position. Stop until reload on pointer, touch, wheel, or keyboard interaction, or at the bottom of the page. Disable automatic scrolling when reduced motion is requested and preserve section links.
- Preserve aspect ratios and avoid cumulative layout shift.
- Keep navigation and long text understandable in Vietnamese, English, and French.
- No horizontal page overflow at 320 px or above.
- Use sufficient color contrast.
- Show an animated invitation cover with a language selector; opening the envelope reveals the main site. Respect reduced-motion preferences.
- Attempt to play wedding music when the invitation opens and retry after a visitor interaction if necessary; respect browser playback restrictions.
- Play an authorized MP3 file from `public/music/`, with a floating play/pause icon that rotates while playing and respects reduced-motion preferences.
- Loop the configured audio and provide localized playback and error feedback.

## 7. Visual and Content Configuration

Create a central configuration file or structured data source for:

- Couple names.
- Short ceremony title.
- Date and time.
- Invitation message.
- Vietnamese, English, and French values for all displayed text.
- Schedule events.
- Couple story.
- Venue details.
- Map links.
- Contact details.
- Dress code.
- Photo paths and captions.
- Theme colors.
- Social sharing metadata.
- Locale-specific social titles and descriptions.

Configuration values must not require component code changes.
The three locale objects must contain the same set of content keys. Missing translation keys must be detected during build or test time.

## 8. Technical Requirements

### 8.1 Recommended Stack

Use a modern static frontend stack such as React + Vite or a framework that exports static files. The selected stack must support GitHub Pages deployment.

The initial implementation should be:

- Responsive.
- SEO-friendly.
- Buildable with one package command.
- Deployable to GitHub Pages.
- Deployable without a custom server.

### 8.2 Routing

- Use hash routing or configure the GitHub Pages deployment for supported route handling.
- Prefer hash links for section navigation if there is no separate route.
- Avoid dynamic routes that require server rewrites for release 1.
- Locale selection must not require a server-side route or create separate build deployments.

### 8.3 Assets

- Store images in a public or static assets directory.
- Prefer WebP for photographs, with JPEG or PNG fallbacks if required.
- Generate appropriately sized image variants for mobile and desktop.
- Use an absolute or repository-relative base path compatible with GitHub Pages project URLs.
- Do not store large raw source images in the deployed bundle when a compressed web version is available.

### 8.4 Performance Targets

For a typical 4G mobile connection:

- Initial bundle size should be no more than 300 KB gzipped, excluding images.
- Hero or first visible image must use high priority loading.
- Album images must use lazy loading.
- No full-page blocking on external resources.
- Maximum Cumulative Layout Shift: 0.1.
- Target Largest Contentful Paint: under 2.5 seconds on a representative mobile device.

## 9. Accessibility Requirements

- Semantic HTML headings and landmarks.
- One primary level-one heading.
- Keyboard-operable navigation and lightbox.
- Visible focus styles.
- The language selector must expose the active language accessibly and be keyboard operable.
- Update the document language attribute whenever the selected locale changes.
- Descriptive link text.
- Captions or alternative text for meaningful images.
- Decorative images should use empty alternative text.
- Form fields must have associated labels if forms are added.
- Respect reduced motion.

## 10. GitHub Pages Deployment

The app repository should include:

- A production build script.
- A GitHub Actions workflow for build and deployment.
- A documented GitHub Pages configuration step.
- Correct base URL handling for a project repository or custom domain.
- A deployable `404.html` fallback if client-side routes are used.
- A `.nojekyll` file if required by deployment tooling.

Deployment process:

1. Push changes to the configured default branch.
2. GitHub Actions builds the app.
3. GitHub Pages publishes the build output.
4. The public URL is available after the workflow completes.

The deployment workflow must not commit secrets or private credentials.

## 11. Data Model

Example event object:

```json
{
  "id": "ceremony",
  "title": {
    "vi": "Lễ cưới",
    "en": "Ceremony",
    "fr": "Cérémonie"
  },
  "date": "2027-02-21",
  "startTime": "09:00",
  "endTime": "10:30",
  "venue": {
    "vi": "Hội trường",
    "en": "Example Hall",
    "fr": "Salle de réception"
  },
  "address": {
    "vi": "Địa chỉ mẫu",
    "en": "Example Address",
    "fr": "Adresse exemple"
  },
  "mapUrl": "https://maps.example.com",
  "notes": {
    "vi": "Vui lòng có mặt trước 30 phút.",
    "en": "Please arrive 30 minutes early.",
    "fr": "Veuillez arriver 30 minutes avant."
  }
}
```

Example photo object:

```json
{
  "src": "/images/wedding/photo-01.webp",
  "alt": {
    "vi": "Cặp đôi mỉm cười trong buổi chụp ảnh lễ đính hôn",
    "en": "The couple smiling at the engagement photo session",
    "fr": "Le couple souriant lors de la séance photo de fiançailles"
  },
  "caption": {
    "vi": "Buổi chụp ảnh lễ đính hôn",
    "en": "Engagement photo session",
    "fr": "Séance photo de fiançailles"
  }
}
```

Paths must be interpreted correctly when hosted below a GitHub Pages repository path.

## 12. State and Error Handling

- Missing optional configuration must not break the page.
- Missing images must show a non-disruptive fallback.
- External map links must not break navigation if unavailable.
- Invalid schedule dates or times must be reported during build or test time.
- RSVP submissions, if configured, must show loading, success, validation, and error states in the active language.

## 13. Privacy and Security

- Do not expose guest information or private credentials in source control.
- Do not include personal details not approved for public release.
- Third-party embeds and analytics require explicit configuration.
- If analytics are added, obtain the couple's consent and explain tracking.
- External links must use safe browser behavior where appropriate.

## 14. Content Quality Requirements

All public content must:

- Use the correct names and date format.
- Use consistent spelling for names and venue locations.
- Be reviewed for sensitive or personal information.
- Be complete in Vietnamese, English, and French.
- Include culturally appropriate and grammatically accurate translations.
- No key or user-facing fallback text may remain English-only when French or Vietnamese is active.
- If a translation is missing, block build or test completion until it is added.

## 15. Acceptance Criteria

The release is complete only when:

- The app loads successfully on GitHub Pages.
- The hero section shows the couple names, date, and invitation message.
- The user can switch among Vietnamese, English, and French without reloading or changing section.
- All configured content and controls are displayed in the active language.
- The language choice persists after reload and the browser language fallback works.
- The schedule renders every configured event.
- Every event address and map link is correct.
- The album opens and closes correctly on mobile and desktop.
- Keyboard users can operate navigation and the album.
- Every image has meaningful alternative text or is marked decorative.
- The app has no horizontal overflow at 320 px width.
- The app works without JavaScript for no-JS navigation or clearly provides a safe fallback.
- Social sharing metadata is present.
- The production build completes without warnings or errors.
- The deployed app passes basic mobile and desktop smoke tests.
- The deployed app has no blocked console errors.
- At least one private-content and one public-content review has been completed before launch.

## 16. Validation Plan

- Build and lint checks.
- Unit tests for configuration parsing and schedule formatting.
- Translation completeness tests for Vietnamese, English, and French.
- Component tests for key navigation and album interactions.
- Manual and automated checks in VI, EN, and FR locales.
- Automated accessibility checks.
- Responsive viewport tests at 320 px, 375 px, 768 px, and 1440 px.
- Manual tests in iOS Safari and Android Chrome.
- Production deployment smoke test.
- Broken-link and broken-image check.

## 17. Initial Delivery Scope

Phase 1 deliverables:

1. Project structure and build setup.
2. Central wedding content configuration.
3. Vietnamese, English, and French content and language switching.
4. Mobile-first invitation hero.
5. Schedule and venue sections.
6. Wedding story section.
7. Photo album with lightbox.
8. GitHub Pages deployment workflow.
9. README with setup, translation, and content editing instructions.

Items for later phases:

- RSVP.
- Guestbook.
- Countdown.
- Additional languages beyond Vietnamese, English, and French.
- Advanced animation.
