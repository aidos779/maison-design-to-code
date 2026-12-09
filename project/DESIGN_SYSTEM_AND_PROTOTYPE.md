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
- Layout rules: 8 px base rhythm, 4 px control radius, responsive gutters and a three-column desktop property grid that reduces to two columns on tablet and one on mobile.

Use Figma Components and Variants for reusable controls, Auto Layout for navigation, forms, cards and section stacks, and semantic variables for colour, spacing, radius and interaction state.

## Figma Variables for the interactive prototype

Create variables in a `Prototype` collection:

| Variable | Type | Initial value | Prototype use |
|---|---|---|---|
| `userRole` | String | `buyer` | Switch between buyer and owner entry points |
| `listingStep` | String | `details` | Control details, preview and published screens |
| `listingTitle` | String | empty | Carry the entered property name to preview and confirmation |
| `listingDestination` | String | empty | Carry destination to preview |
| `listingPrice` | Number | 0 | Carry asking price to preview |
| `listingPublished` | Boolean | false | Show success state and catalogue return action |
| `menuOpen` | Boolean | false | Show or hide mobile navigation |

The owner scenario is: set `userRole` to `owner`, open the listing form, enter details, set `listingStep` to `preview`, then set `listingPublished` to true when the owner publishes. Conditions show the corresponding screen. The buyer scenario uses catalogue filters and an enquiry modal.

