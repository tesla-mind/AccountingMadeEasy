"use client";

import { useEffect, useState } from "react";
import Switch from "@mui/material/Switch";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

type ColorMode = "light" | "dark";
const STORAGE_KEY = "ams_color_mode";

export default function ThemeToggle() {
  const [mode, setMode] = useState<ColorMode>("light");

  useEffect(() => {
    const savedMode = window.localStorage.getItem(STORAGE_KEY);
    if (savedMode === "light" || savedMode === "dark") {
      setMode(savedMode);
      document.documentElement.setAttribute("data-mode", savedMode);
    }
  }, []);

  function toggleMode() {
    const nextMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    document.documentElement.setAttribute("data-mode", nextMode);
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  }

  return (
    <div className="flex items-center justify-end">
      <label
        htmlFor="color-mode-switch"
        className="mui-mode-toggle inline-flex cursor-pointer items-center gap-1.5 px-2 py-1 text-xs font-medium"
        title="Switch Light / Dark Mode"
      >
        {mode === "light" ? (
          <LightModeIcon aria-hidden="true" sx={{ color: "var(--accent-dark)", fontSize: 18 }} />
        ) : (
          <DarkModeIcon aria-hidden="true" sx={{ color: "var(--accent-dark)", fontSize: 18 }} />
        )}
        <Switch
          id="color-mode-switch"
          checked={mode === "dark"}
          onChange={toggleMode}
          inputProps={{ "aria-label": "Toggle light and dark mode" }}
          size="small"
          sx={{
            width: 38,
            height: 24,
            padding: "3px",
            "& .MuiSwitch-switchBase": {
              padding: "3px",
              "&.Mui-checked": {
                transform: "translateX(14px)",
                color: "var(--accent-text)",
                "& + .MuiSwitch-track": {
                  backgroundColor: "var(--accent)",
                  opacity: 1,
                },
              },
            },
            "& .MuiSwitch-thumb": { width: 18, height: 18 },
            "& .MuiSwitch-track": {
              borderRadius: 12,
              backgroundColor: "#D8CFC7",
              opacity: 1,
            },
          }}
        />
        <span>{mode === "light" ? "Light" : "Dark"}</span>
      </label>
    </div>
  );
}
