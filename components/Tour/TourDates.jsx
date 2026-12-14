import styles from "./TourDates.module.css";

const STATUS = {
  "on-sale": { label: "Tickets", schema: "InStock" },
  "few-left": { label: "Last few", schema: "LimitedAvailability" },
  "sold-out": { label: "Sold out", schema: "SoldOut" },
};

// Parse as UTC so the day never shifts with the visitor's timezone
const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const fmt = (iso, opts) =>
  toDate(iso).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });

// Event structured data, so dates can show up in Google search results
function schema(artist, dates) {
  const events = dates.map((d) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${artist} live in ${d.city}`,
    startDate: d.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    performer: { "@type": "MusicGroup", name: artist },
    location: {
      "@type": "Place",
      name: d.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: d.city,
        addressCountry: d.country,
      },
    },
    offers: {
      "@type": "Offer",
      url: d.tickets,
      availability: `https://schema.org/${STATUS[d.status].schema}`,
    },
  }));

  return JSON.stringify(events).replace(/</g, "\\u003c");
}

/**
 * Tour dates as a stack of ticket stubs. Plain HTML list, no animation:
 * it lives on the still layer so it's easy to read and click.
 */
export default function TourDates({ artist, dates }) {
  if (!dates.length) {
    return <p className={styles.empty}>No dates right now. Check back soon.</p>;
  }

  return (
    <>
      <ol className={styles.list}>
        {dates.map((d) => {
          const status = STATUS[d.status];
          const soldOut = d.status === "sold-out";

          return (
            <li key={`${d.date}-${d.city}`} className={styles.stub}>
              <time className={styles.date} dateTime={d.date}>
                <span className={styles.day}>{fmt(d.date, { day: "2-digit" })}</span>
                <span className={styles.month}>{fmt(d.date, { month: "short" })}</span>
              </time>

              <div className={styles.where}>
                <span className={styles.city}>{d.city}</span>
                <span className={styles.venue}>{d.venue}</span>
              </div>

              <div className={styles.action}>
                {soldOut ? (
                  <span className={styles.soldOut}>{status.label}</span>
                ) : (
                  <a
                    className={styles.tickets}
                    href={d.tickets}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${status.label}: ${d.city}, ${fmt(d.date, {
                      day: "numeric",
                      month: "long",
                    })}`}
                  >
                    {status.label}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema(artist, dates) }}
      />
    </>
  );
}
