import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

type SettingStore = UserPreferences & PreferencesActionType;
export const useSettingStore = create<SettingStore>()(
  persist(
    immer((set) => ({
      language: "ko",
      fontSize: "medium",
      notifications: {
        email: false,
        push: false,
        desktop: false,
      },
      colorScheme: "system",
      updateLanguage: () => {},
      updateFontSize: () => {},
      updateNotifications: () => {},
      updateColorScheme: () => {},
    })),
    { name: "setting-storage" },
  ),
);
