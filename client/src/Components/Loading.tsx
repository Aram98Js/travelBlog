
import { Compass } from "lucide-react";
import { useTranslation } from "react-i18next";
import  "./loading.scss";

interface LoadingProps {
  fullScreen?: boolean;
}

const Loading = ({ fullScreen = true }: LoadingProps) => {
  const { t } = useTranslation();

  return (
    <div
      className={`loading ${
        fullScreen ? "fullScreen" : "inline"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="content}">
        <div className="compassWrapper">
          <div className="outerRing"></div>
          <div className="innerRing"></div>

          <div className="compass">
            <Compass
              size={75}
              strokeWidth={1.3}
              aria-hidden="true"
            />
          </div>

          <span className="north">N</span>
          <span className="south">S</span>
          <span className="east">E</span>
          <span className="west">W</span>
        </div>

        <h1 className="title">
          {t("logo.title")}
        </h1>

        <div className="goldLine"></div>

        <p className="description">
          {t("loading.description")}
        </p>

        <div className="progress">
          <div className="progressBar"></div>
        </div>

        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default Loading;
