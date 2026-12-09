# MAISON | UI Kit and Prototype Specification

## Visual direction

Premium editorial styling with architectural photography, restrained colour and generous spacing. The existing V2 uses Instrument Serif for display headings and DM Sans for interface and body text.

## Colour palette

| Token | Value | Use |
|---|---|---|
| Page | `#FAF9F6` | Main page background |
| Surface | `#FFFFFF` | Cards, fields and dialogs |
| Quiet surface | `#ECEFE7` | Secondary controls |
| Primary text | `#242820` | Headings and body copy |
| Secondary text | `#595E54` | Labels and supporting copy |
| Primary action | `#303D31` | Primary buttons |
| Subtle border | `#D8DAD1` | Input and card borders |
| Success | `#42684B` | Success confirmation |
| Warning | `#8A5A20` | Caution and incomplete states |
| Error | `#A13D32` | Field errors |
| Information | `#456B7A` | Informational guidance |

## Typography

- Display: Instrument Serif, 84/88 desktop and 60/64 mobile.
- Section heading: Instrument Serif, 48/56 desktop and 40/46 mobile.
- Card title: Instrument Serif, 32/40.
- Body: DM Sans, 15/22.
- Navigation: DM Sans, 14/20.
- Caption: DM Sans, 13/18.
- Label: DM Sans, 11/16, uppercase with letter spacing.

## Components and states

- Buttons: primary, outline and secondary; default, hover, active, disabled and focus.
- Form fields: text, email, number, select, textarea and file input; default, focus, error and disabled.
- Property card: image, destination, name, key facts and price; default and hover.
- Navigation: desktop links and mobile menu.
- Dialog: property details, buyer enquiry and owner listing.
- Feedback: empty search state, validation message and published confirmation.
- Layout rules: 8 px base rhythm, 4 px control radius, responsive gutters, a three-column desktop property grid that reduces to two columns on tablet and one on mobile, and a subtle 1 px border in place of decorative shadows.
- Accessibility: semantic labels, visible keyboard focus, readable contrast, keyboard-reachable controls, and inline error text associated with the affected field.

Use Figma Components and Variants for reusable controls, Auto Layout for navigation, forms, cards and section stacks, and semantic variables for colour, spacing, radius and interaction state.

## Interactive prototype status and completion plan

The open Figma file currently has four Variables (`userRole`, `listingStep`, `listingPublished`, `listingPrice`) and one Publish hotspot that sets `listingPublished=true`. The complete details → review → published path is not yet wired in Figma. This status is stated explicitly so the defense does not overclaim what the live prototype demonstrates.

Prepared mobile screens are in `project/figma-assets/08-owner-details-screen.svg`, `09-owner-review-screen.svg` and `10-owner-published-screen.svg`. Import them as separate 430 × 900 frames, then connect the actions described below. `11-ui-kit-states.svg` documents the UI Kit states for import on the design-system page.

## Target Variables for the completed prototype

Create variables in a `Prototype` collection:

| Variable | Type | Initial value | Prototype use |
|---|---|---|---|
| `userRole` | String | `buyer` | Switch between buyer and owner entry points |
| `listingStep` | String | `details` | Control details, preview and published screens |
| `listingTitle` | String | `Villa by the sea` | Carry the sample property name to preview and confirmation |
| `listingDestination` | String | `Costa Blanca` | Carry the sample destination to preview |
| `listingPrice` | Number | 2500000 | Carry the sample asking price to preview |
| `listingPublished` | Boolean | false | Show success state and catalogue return action |
| `menuOpen` | Boolean | false | Show or hide mobile navigation |

For the completed prototype, the details screen's review action should set the sample title, destination, price and `listingStep=preview`, then open the review screen. Edit should return to details. Publish should set `listingPublished=true` and `listingStep=published`, then open the confirmation screen. The buyer scenario uses catalogue filters and an enquiry modal.

