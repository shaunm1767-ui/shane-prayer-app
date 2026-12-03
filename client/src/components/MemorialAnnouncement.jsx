export default function MemorialAnnouncement({ onClose }) {
  return (
    <section style={styles.card}>
      <div style={styles.om}>{"\u0950"}</div>

      <h3 style={styles.gold}>JAI SHREE RAAM</h3>

      <p style={styles.gold}>IN LOVING MEMORY</p>

      <img src="/images/pundit-shane-portrait.jpg" alt="Pundit Shane" style={{ width: "100%", maxWidth: 220, height: "auto", display: "block", margin: "16px auto", borderRadius: 18, border: "2px solid #d6a84b" }} />
      <h2>Lalldeo Maharaj</h2>
      <h3>(Pundit Shane)</h3>

      <p>21 April 1946 - 1 December 2026</p>

      <hr style={styles.divider} />

      <p>
        With heartfelt gratitude, the Maharaj family thanks
        everyone for their prayers, love and support during
        this difficult time.
      </p>

      <p>
        Through Shane Satsang, we hope to continue his legacy
        of devotion, spiritual guidance and service.
      </p>

      <a
        href="https://youtu.be/HnmKdCtGSG0"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.button}
      >
        Watch Funeral Service
      </a>

      <hr style={styles.divider} />

      <h2 style={styles.gold}>The Journey of the Soul</h2>

      <p>
        Join us over the coming days as we explore the sacred
        teachings of the Garuda Purana through evening
        readings, prayer and spiritual reflection.
      </p>

      <p>
        Each evening, we will share spiritual guidance
        and chapter reflections as we honour his memory
        and pray for his soul's onward journey.
      </p>

      <p style={styles.gold}>
        Om Shanti Shanti Shanti
      </p>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          style={styles.button}
        >
          Continue to Prayer
        </button>
      )}
    </section>
  );
}

const styles = {
  card: {
    background: "#211d16",
    border: "1px solid #695333",
    borderRadius: 20,
    padding: 22,
    margin: "0 0 16px",
    textAlign: "center",
    color: "#e0e0e0",
    lineHeight: 1.65,
    overflowWrap: "break-word"
  },
  om: {
    fontSize: 42,
    color: "#d6a84b"
  },
  gold: {
    color: "#d6a84b"
  },
  divider: {
    border: 0,
    borderTop: "1px solid #695333",
    margin: "20px 0"
  },
  button: {
    display: "block",
    boxSizing: "border-box",
    width: "100%",
    padding: 14,
    margin: "16px 0",
    background: "#493923",
    color: "#f1d7a1",
    border: "1px solid #80643b",
    borderRadius: 12,
    textDecoration: "none",
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer"
  }
};