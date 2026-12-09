# MAISON | User Flows

## Buyer flow

```mermaid
flowchart TD
    A[Open MAISON] --> B[Browse featured residences]
    B --> C{Use filters?}
    C -->|Yes| D[Choose destination, type or price]
    D --> E[Apply filters]
    C -->|No| F[Select a residence]
    E --> G{Any results?}
    G -->|No| H[Show empty state]
    H --> I[Change or clear filters]
    I --> D
    G -->|Yes| F
    F --> J[Review residence details]
    J --> K{Continue?}
    K -->|Keep browsing| B
    K -->|Enquire| L[Write enquiry brief]
    L --> M[Download enquiry brief]
    M --> N[Show completion message]
```

**Entry:** landing page. **Success:** the buyer downloads a property-specific enquiry brief. **Alternative states:** no matching results, filter reset, close property details, return to catalogue.

## Property owner flow

```mermaid
flowchart TD
    A[Open MAISON] --> B[Choose List your property]
    B --> C[Enter owner contact details]
    C --> D[Enter residence details]
    D --> E[Add photographs if available]
    E --> F{Required fields valid?}
    F -->|No| G[Show field errors]
    G --> C
    F -->|Yes| H[Review listing preview]
    H --> I{Ready to publish?}
    I -->|Edit| C
    I -->|Publish| J[Publish listing]
    J --> K[Show publication confirmation]
    K --> L[Return to catalogue with listing visible]
```

**Entry:** desktop or mobile navigation. **Success:** the owner sees confirmation and the new residence in the catalogue for the current demo session. **Alternative states:** validation errors, optional photographs omitted, owner edits the preview, owner closes the form.

