import { useState, type FormEvent } from "react";
import { Button } from "./Button";
import type { Residence } from "../listings";

export function ListingSubmission({
  publish,
}: {
  publish: (residence: Residence) => void;
}) {
  const [step, setStep] = useState<"details" | "review" | "published">(
    "details",
  );
  const [draft, setDraft] = useState<Residence | null>(null);

  function reviewListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("property-name") ?? "");
    const place = String(data.get("destination") ?? "");
    const description = String(data.get("property-description") ?? "");
    setDraft({
      name,
      place,
      country: "International",
      type: String(data.get("property-type") ?? "Residence"),
      price: Number(data.get("asking-price")),
      beds: Number(data.get("bedrooms")),
      baths: Number(data.get("bathrooms")),
      area: Number(data.get("area")),
      image: "villa",
      destinationImage: "villa",
      alt: `Sample photograph for ${name}`,
      destinationAlt: `Residence in ${place}`,
      description,
    });
    setStep("review");
  }

  if (step === "published" && draft) {
    return (
      <section className="listing-success" aria-live="polite">
        <p className="eyebrow">Listing published</p>
        <h2 id="dialog-title">{draft.name} is now listed</h2>
        <p>The residence is visible in the MAISON catalogue for this demo session.</p>
        <p className="caption">
          The prototype keeps listings in memory only. It sends no owner details
          or photographs to a server.
        </p>
      </section>
    );
  }

  if (step === "review" && draft) {
    return (
      <section className="listing-success">
        <p className="eyebrow">Review your listing</p>
        <h2 id="dialog-title">{draft.name}</h2>
        <p>{draft.place} · {draft.type}</p>
        <p>{draft.beds} beds · {draft.baths} baths · {draft.area} m²</p>
        <p>€{draft.price.toLocaleString("en-IE")}</p>
        <p>{draft.description}</p>
        <p className="caption">
          The prototype uses a sample photograph. Selected files stay in this
          browser and are not uploaded.
        </p>
        <div className="listing-review-actions">
          <Button kind="outline" onClick={() => setStep("details")}>
            Edit details
          </Button>
          <Button
            onClick={() => {
              publish(draft);
              setStep("published");
            }}
          >
            Publish listing
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <p className="eyebrow">For property owners</p>
      <h2 id="dialog-title">Share your residence</h2>
      <p>Enter the property details, review the presentation and publish.</p>
      <form className="listing-form" onSubmit={reviewListing}>
        <label>
          Your name
          <input name="owner-name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input
            name="owner-email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          Property name
          <input
            name="property-name"
            defaultValue={draft?.name}
            placeholder="e.g. Villa by the sea"
            required
          />
        </label>
        <div className="listing-fields">
          <label>
            Destination
            <input
              name="destination"
              defaultValue={draft?.place}
              placeholder="City or region"
              required
            />
          </label>
          <label>
            Property type
            <select name="property-type" defaultValue={draft?.type ?? ""} required>
              <option value="" disabled>Select type</option>
              <option>Villa</option>
              <option>Apartment</option>
              <option>Chalet</option>
              <option>Estate</option>
            </select>
          </label>
        </div>
        <div className="listing-fields">
          <label>
            Bedrooms
            <input name="bedrooms" type="number" min="0" defaultValue={draft?.beds} required />
          </label>
          <label>
            Bathrooms
            <input name="bathrooms" type="number" min="0" defaultValue={draft?.baths} required />
          </label>
        </div>
        <label>
          Interior area (m²)
          <input name="area" type="number" min="1" defaultValue={draft?.area} required />
        </label>
        <label>
          Asking price (EUR)
          <input
            name="asking-price"
            type="number"
            min="1"
            inputMode="numeric"
            defaultValue={draft?.price}
            placeholder="e.g. 2500000"
            required
          />
        </label>
        <label>
          Tell us about the residence
          <textarea
            name="property-description"
            minLength={20}
            maxLength={1200}
            rows={3}
            defaultValue={draft?.description}
            placeholder="Architecture, setting, key details"
            required
          />
        </label>
        <label>
          Photographs (optional)
          <input name="property-photos" type="file" accept="image/*" multiple />
        </label>
        <p className="caption">
          The classroom prototype does not upload files or retain personal data.
        </p>
        <Button type="submit">Review listing</Button>
      </form>
    </>
  );
}
