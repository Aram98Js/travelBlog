import React, { useState} from 'react'
import './appearanceSettings.scss'
import { useTranslation } from 'react-i18next';
import { useOutletContext } from "react-router-dom";
import type { Dispatch, SetStateAction } from "react";

export type Theme = "light"|"dark"|"system";


type AppearanceContext = {
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
};

const AppearanceSettings = () => {

  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
const { theme, setTheme } = useOutletContext<AppearanceContext>();
  const {t} = useTranslation()
const handleChangeTheme = (
  evt: React.ChangeEvent<HTMLInputElement>
) => {
  const selectedTheme = evt.target.value as Theme;

  setTheme(selectedTheme);
};


const saveAppearance = async (
  evt: React.FormEvent<HTMLFormElement>
) => {
  evt.preventDefault();

  const token = localStorage.getItem("data_token");

  if (!token) {
    setMessage("Admin token not found");
    return;
  }

  try {
    setSaving(true);
    setMessage("");

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/admin/settings`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          appearance: {
            theme
          }
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to save appearance settings");
    }

    const data = await response.json();

    console.log("APPEARANCE SAVED:", data);

    setMessage("Appearance settings saved successfully");
  } catch (error) {
    console.error("SAVE APPEARANCE ERROR:", error);

    setMessage("Failed to save appearance settings");
  } finally {
    setSaving(false);
  }
};



  return (
      <section className="appearance-settings">

      {/* Header */}

      <div className="appearance-settings__header">

        <h2>{t("adminAppearance")}</h2>

        <p>
         {t("adminAppearanceParagraph")}
        </p>

      </div>


      <form
        className="appearance-settings__form"
        onSubmit={saveAppearance}
      >

        {/* Theme */}

        <div className="appearance-settings__section">

          <div className="appearance-settings__section-header">

            <h3> {t("adminAppearanceTheme")}</h3>

            <p>
              {t("adminAppearanceThemeParagraph")}
            </p>

          </div>


          <div className="appearance-settings__theme-options">

            {/* Light */}

            <label
              className={`theme-card ${
                theme === "light" ? "active" : ""
              }`}
            >

              <input
                type="radio"
                name="theme"
                value="light"
                checked={theme === "light"}
                onChange={handleChangeTheme}
              />

              <div className="theme-card__preview theme-card__preview--light">
                <div className="preview-header"></div>

                <div className="preview-content">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="theme-card__info">
                <strong>{t("adminAppearanceLightTheme")}</strong>
                <span>{t("adminAppearanceLightThemeParagraph")}</span>
              </div>

            </label>


            {/* Dark */}

            <label
              className={`theme-card ${
                theme === "dark" ? "active" : ""
              }`}
            >

              <input
                type="radio"
                name="theme"
                value="dark"
                checked={theme === "dark"}
                onChange={handleChangeTheme}
              />

              <div className="theme-card__preview theme-card__preview--dark">
                <div className="preview-header"></div>

                <div className="preview-content">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="theme-card__info">
                <strong>{t("adminAppearanceDarkTheme")}</strong>
                <span>{t("adminAppearanceDarkThemeParagraph")}</span>
              </div>

            </label>


            {/* System */}

            <label
              className={`theme-card ${
                theme === "system" ? "active" : ""
              }`}
            >

              <input
                type="radio"
                name="theme"
                value="system"
                checked={theme === "system"}
                onChange={handleChangeTheme}
              />

              <div className="theme-card__preview theme-card__preview--system">
                <div className="preview-half preview-half--light">
                  <div></div>
                </div>

                <div className="preview-half preview-half--dark">
                  <div></div>
                </div>
              </div>

              <div className="theme-card__info">
                <strong>{t("adminAppearanceSystemTheme")}</strong>
                <span>{t("adminAppearanceSystemThemeParagraph")}</span>
              </div>

            </label>

          </div>

        </div>




        


        {/* Save */}

        <button
  type="submit"
  className="appearance-settings__save"
  disabled={saving}
>
  {saving ? "Saving..." : t("saveChangeText")}
</button>

{message && (<p role="status">{message}</p>)}
      </form>

    </section>
  )
}

export default AppearanceSettings