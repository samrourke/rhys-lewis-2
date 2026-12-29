"use client";

import { useEffect, useState } from "react";
import { dummyDates } from "./dummyDates";
import styles from "./Dates.module.css";
import Button from "../Button/Button";

const formatDate = (datetime) =>
  new Date(datetime).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });

export default function Dates({ artist, appId, fallbackUrl }) {
  const dates = dummyDates;
  const link = "https://rhyslewis.os.fan/sign-up-to-rhys-lewis-mailer";
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  //   useEffect(() => {
  //     let active = true;
  //     const controller = new AbortController();
  //     const timeout = setTimeout(() => controller.abort(), 8000);

  //     async function loadDates() {
  //       setStatus("loading");
  //       try {
  //         const res = await fetch(
  //           `https://rest.bandsintown.com/artists/${encodeURIComponent(artist)}/events/?app_id=${encodeURIComponent(appId)}`,
  //           { signal: controller.signal },
  //         );
  //         if (!res.ok) throw new Error(`Bandsintown returned ${res.status}`);

  //         const data = await res.json();
  //         if (!Array.isArray(data)) throw new Error("Unexpected response");

  //         if (active) {
  //           setEvents(data);
  //           setStatus("ready");
  //         }
  //       } catch (err) {
  //         if (active) {
  //           console.error("Could not load tour dates:", err);
  //           setStatus("error");
  //         }
  //       } finally {
  //         clearTimeout(timeout);
  //       }
  //     }

  //     loadDates();

  //     return () => {
  //       active = false;
  //       clearTimeout(timeout);
  //       controller.abort();
  //     };
  //   }, [artist, appId]);

  //   if (status === "loading") return <p>Loading dates…</p>;

  //   if (status === "error") {
  //     return (
  //       <p>
  //         Couldn't load dates right now.{" "}
  //         {fallbackUrl && <a href={fallbackUrl}>See them on Bandsintown</a>}
  //       </p>
  //     );
  //   }

  if (dates.length === 0) {
    return (
      <div className={styles.noTourDiv}>
        <h3>New Dates Announced Soon</h3>
        <Button link={link} text="Notify Me" />
      </div>
    );
  }

  return (
    <div className={styles.paper}>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <filter id="rough-paper" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="4"
            seed="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div
        className={styles.sheetBack}
        style={{
          filter:
            "url(#rough-paper) drop-shadow(0 8px 14px rgb(45 36 28 / 0.25))",
        }}
      />
      <div
        className={styles.sheet}
        style={{
          filter:
            "url(#rough-paper) drop-shadow(0 1px 2px rgb(45 36 28 / 0.3))",
        }}
      />
      <div className={styles.tape} />

      <table className={styles.dates}>
        <thead className={styles.th}>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Venue</th>
            <th scope="col">Location</th>
            <th scope="col">Tickets</th>
          </tr>
        </thead>
        <tbody>
          {dates.map((event) => {
            const ticketUrl = event.offers?.[0]?.url;
            const location = [event.venue?.city, event.venue?.country]
              .filter(Boolean)
              .join(", ");

            return (
              <tr key={event.id} className={styles.tr}>
                <td className={styles.td}>
                  <time dateTime={event.datetime}>
                    {formatDate(event.datetime)}
                  </time>
                </td>
                <td>{event.venue?.name}</td>
                <td>{location}</td>
                <td>
                  {ticketUrl ? (
                    // <a href={ticketUrl} target="_blank" rel="noopener noreferrer">
                    //   Tickets
                    // </a>
                    <Button text="Tickets" size="sm" link={ticketUrl} />
                  ) : (
                    "–"
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
