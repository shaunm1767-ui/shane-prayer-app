import { useState, useEffect } from "react";
import { initializePushNotifications } from "../services/pushNotifications";

import BottomNav from "./BottomNav";
import NowPlayingBar from "../components/NowPlayingBar";
import MemorialAnnouncement from "../components/MemorialAnnouncement";

import HomeScreen from "../screens/HomeScreen";
import ListenScreen from "../screens/ListenScreen";
import PrayScreen from "../screens/PrayScreen";
import SupportScreen from "../screens/SupportScreen";
import SettingsScreen from "../screens/SettingsScreen";

const MEMORIAL_KEY = "shane_memorial_2026_seen";

export default function AppShell() {
  const [tab, setTab] = useState("pray");

  useEffect(() => {
    let disposed = false;
    let cleanup;
    initializePushNotifications(() => { if (!disposed) setTab("home"); }).then(fn => { if (disposed) fn(); else cleanup = fn; });
    return () => { disposed = true; cleanup?.(); };
  }, []);

  const [showMemorial, setShowMemorial] = useState(() => {
    try {
      return localStorage.getItem(MEMORIAL_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const dismissMemorial = () => {
    try {
      localStorage.setItem(MEMORIAL_KEY, "true");
    } catch {
      // Continue even if local storage is unavailable.
    }

    setShowMemorial(false);
    setTab("pray");
  };

  const renderScreen = () => {
    switch (tab) {
      case "home":
        return <HomeScreen />;

      case "listen":
        return <ListenScreen />;

      case "pray":
        return <PrayScreen />;

      case "support":
        return <SupportScreen />;

      case "settings":
        return <SettingsScreen />;

      default:
        return <HomeScreen />;
    }
  };

  if (showMemorial) {
    return (
      <div style={styles.memorialPage}>
        <div style={styles.memorialContainer}>
          <MemorialAnnouncement onClose={dismissMemorial} />

<a
  href="https://www.facebook.com/share/v/1A2bfUS2DF/"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "block",
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    background: "#1877F2",
    color: "#fff",
    textAlign: "center",
    textDecoration: "none",
    fontWeight: 700
  }}
>
  Watch Satsang on Facebook
</a>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.shell}>
      <div style={styles.content}>
        {renderScreen()}
      </div>

      <NowPlayingBar />

      <BottomNav
        current={tab}
        setTab={setTab}
      />
    </div>
  );
}

const styles = {
  shell: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#121212",
    color: "#ffffff",
    overflow: "hidden",
  },

  content: {
    flex: 1,
    overflowY: "auto",
    paddingBottom: 140,
    background: "#121212",
  },

  memorialPage: {
    height: "100dvh",
    overflowY: "auto",
    background: "#121212",
    color: "#ffffff",
    padding: "18px 14px",
    boxSizing: "border-box",
  },

  memorialContainer: {
    width: "100%",
    maxWidth: 460,
    margin: "0 auto",
  },
};