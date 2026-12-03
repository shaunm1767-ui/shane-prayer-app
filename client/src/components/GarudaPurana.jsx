import { useEffect, useState } from "react";
import { doc, getDocFromServer } from "firebase/firestore";
import { db } from "../firebase";

export default function GarudaPurana() {
  const [readings, setReadings] = useState({});
  const [openDay, setOpenDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const days = Array.from({ length: 10 }, (_, i) => i + 1);

  useEffect(() => {
    let active = true;

    async function loadReadings() {
      const available = {};
      let failed = false;

      await Promise.all(
        days.map(async (day) => {
          const id = `garuda-purana-day-${String(day).padStart(2, "0")}`;

          try {
            const snapshot = await getDocFromServer(
              doc(db, "spiritual_readings", id)
            );

            if (snapshot.exists()) {
              const data = snapshot.data();

              if (data.published === true) {
                available[day] = data;
              }
            }
          } catch (err) {
            if (err.code !== "permission-denied") {
              failed = true;
              console.error("Reading unavailable:", err);
            }
          }
        })
      );

      if (active) {
        setReadings(available);
        setError(failed);
        setLoading(false);
      }
    }

    loadReadings();

    return () => {
      active = false;
    };
  }, []);

  function shareReading(reading) {
    const message = [
      "SHANE SATSANG",
      "Garuda Purana - The Journey of the Soul",
      `Evening ${reading.day}`,
      reading.title,
      reading.subtitle,
      reading.summary,
      reading.content,
      reading.prayer,
      "Jai Shree Raam"
    ].filter(Boolean).join("\n\n");

    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }

  return (
    <section style={styles.card}>
      <div style={styles.om}>{"\u0950"}</div>

      <div style={styles.label}>
        EVENING SPIRITUAL SERIES
      </div>

      <h2 style={styles.title}>Garuda Purana</h2>

      <h3 style={styles.subtitle}>
        The Journey of the Soul
      </h3>

      <p style={styles.intro}>
        Ten evenings of prayer, understanding
        and spiritual reflection.
      </p>

      <hr style={styles.divider} />

      {loading && (
        <p style={styles.muted}>
          Loading spiritual readings...
        </p>
      )}

      {error && (
        <p style={styles.muted}>
          Some readings could not be loaded.
          Please check your connection and reopen Home.
        </p>
      )}

      {!loading && days.map((day) => {
        const reading = readings[day];
        const isOpen = openDay === day;

        return (
          <div key={day} style={styles.reading}>
            <button
              type="button"
              disabled={!reading}
              aria-expanded={Boolean(reading && isOpen)}
              onClick={() =>
                setOpenDay(isOpen ? null : day)
              }
              style={{
                ...styles.dayButton,
                opacity: reading ? 1 : 0.65,
                cursor: reading ? "pointer" : "default"
              }}
            >
              <span>
                Evening {String(day).padStart(2, "0")}
              </span>

              <span style={styles.status}>
                {reading
                  ? isOpen ? "Close" : "Read"
                  : error ? "Unavailable" : "Upcoming"}
              </span>
            </button>

            {reading && (
              <div style={styles.readingTitle}>
                {reading.title}
              </div>
            )}

            {reading && isOpen && (
              <div style={styles.content}>
                <h3 style={styles.gold}>
                  {reading.title}
                </h3>

                <p style={styles.gold}>
                  {reading.subtitle}
                </p>

                <p>{reading.summary}</p>

                <div style={styles.body}>
                  {reading.content}
                </div>

                <hr style={styles.divider} />

                <p style={styles.gold}>
                  {reading.prayer}
                </p>

                <a
                  href={shareReading(reading)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.share}
                >
                  Share on WhatsApp
                </a>
              </div>
            )}
          </div>
        );
      })}

      <p style={styles.closing}>
        Om Shanti Shanti Shanti
      </p>
    </section>
  );
}

const styles = {
  card: {
    background: "#211d16",
    border: "1px solid #695333",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    color: "#e0e0e0",
    textAlign: "center"
  },
  om: {
    fontSize: 38,
    color: "#d6a84b"
  },
  label: {
    color: "#d6a84b",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.5,
    marginTop: 10
  },
  title: {
    color: "#f1d7a1",
    fontSize: 26,
    margin: "12px 0 6px"
  },
  subtitle: {
    color: "#d6a84b",
    fontSize: 18,
    margin: "0 0 12px"
  },
  intro: {
    fontSize: 14,
    lineHeight: 1.6,
    color: "#c7c7c7"
  },
  divider: {
    border: 0,
    borderTop: "1px solid #695333",
    margin: "18px 0"
  },
  reading: {
    background: "#2c251b",
    border: "1px solid #493923",
    borderRadius: 12,
    marginBottom: 10,
    overflow: "hidden"
  },
  dayButton: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    padding: 15,
    background: "transparent",
    border: 0,
    color: "#f1d7a1",
    fontSize: 15,
    fontWeight: 600,
    textAlign: "left"
  },
  status: {
    color: "#c5ad83",
    fontSize: 12
  },
  readingTitle: {
    padding: "0 15px 12px",
    color: "#e0e0e0",
    textAlign: "left",
    fontSize: 14
  },
  content: {
    padding: 16,
    textAlign: "left",
    borderTop: "1px solid #695333",
    fontSize: 15,
    lineHeight: 1.8,
    overflowWrap: "break-word"
  },
  body: {
    whiteSpace: "pre-wrap",
    lineHeight: 1.8
  },
  gold: {
    color: "#d6a84b"
  },
  muted: {
    color: "#c7c7c7",
    fontSize: 13
  },
  share: {
    display: "block",
    padding: 13,
    background: "#174b32",
    border: "1px solid #367b50",
    borderRadius: 10,
    color: "#ffffff",
    textDecoration: "none",
    textAlign: "center",
    fontWeight: 600
  },
  closing: {
    color: "#d6a84b",
    fontWeight: 600,
    marginTop: 22
  }
};