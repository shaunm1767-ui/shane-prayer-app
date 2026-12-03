import { Capacitor } from "@capacitor/core";
import { PushNotifications } from "@capacitor/push-notifications";

export async function initializePushNotifications(onOpen) {
  if (Capacitor.getPlatform() !== "android") return () => {};
  const listeners = [];
  try {
    listeners.push(await PushNotifications.addListener("registration", token => {
      localStorage.setItem("shane_fcm_token", token.value);
    }));
    listeners.push(await PushNotifications.addListener("registrationError", error => {
      console.error("Push registration failed", error);
    }));
    listeners.push(await PushNotifications.addListener("pushNotificationReceived", notification => {
      window.alert([notification.title, notification.body].filter(Boolean).join("\n"));
    }));
    listeners.push(await PushNotifications.addListener("pushNotificationActionPerformed", action => {
      onOpen?.(action.notification);
    }));
    let permission = await PushNotifications.checkPermissions();
    if (permission.receive === "prompt") permission = await PushNotifications.requestPermissions();
    if (permission.receive === "granted") await PushNotifications.register();
  } catch (error) {
    console.error("Push initialization failed", error);
  }
  return () => { listeners.forEach(listener => listener.remove()); };
}
