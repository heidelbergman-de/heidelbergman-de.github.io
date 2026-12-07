import React from "react";

import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./css/header.module.css";
import clsx from "clsx";

import CountdownTimer from "./countdown.js";

const floatingDivs = [
  // {
  //   img_path: "img/startpage/header/s03.png",
  //   headline: "Anmeldung",
  //   text: "Melde dich jetzt an...",
  //   button_text: "Anmeldung",
  //   button_link: "https://heidelbergman2024.racepedia.de/",
  // },
  // {
  //   img_path: "img/startpage/header/s03.png",
  //   // Soft hyphen: breaks as "Wettkampf-besprechung" only when the card is narrow.
  //   headline: "Wettkampf­besprechung",
  //   text: "Zur Wettkampfbesprechung...",
  //   button_text: "Infos",
  //   button_link: "/misc/Wettkampfbesprechung.pdf",
  //   isStaticFile: true,
  // },
  {
    img_path: "img/startpage/header/s03.png",
    headline: "Ergebnisse",
    text: "Die Ergebnisse des letzten Heidelberg Triathlon...",
    button_text: "Ergebnisse",
    button_link: "/Wettkampf/Ergebnisse/",
  },
  {
    img_path: "img/startpage/header/s01.png",
    headline: "Strecke",
    text: "Alle Infos zu der Strecke...",
    button_text: "Strecke",
    button_link: "/Strecke/Uebersicht",
  },
  {
    img_path: "img/startpage/header/s02.png",
    headline: "Fotos",
    text: "Zu den Wettkampf-Fotos...",
    button_text: "Fotos!",
    button_link: "https://www.sportograf.com/de/event/19985",
  },
];

function FloatingDiv(props) {
  return (
    <div className={styles.floatingHeaderDiv}>
      <div className={styles.floatingDivRoundImageContainer}>
        <img
          className={styles.floatingHeaderDivImage}
          src={props.img_path}
          alt="Logo"
        />
      </div>
      <div className={styles.floatingHeaderDivTextField}>
        <h4 className={styles.floatingHeaderDivTextHeader}>{props.headline}</h4>
        <p className={styles.floatingHeaderDivTextDesc}>{props.text}</p>
        <div className={styles.floatingHeaderDivButton}>
          {props.isStaticFile ? (
            <a
              className={`button button--primary button--lg ${styles.floatingHeaderDivButtonStyle}`}
              href={props.button_link}
            >
              {props.button_text}
            </a>
          ) : (
            <Link
              className={`button button--primary button--lg ${styles.floatingHeaderDivButtonStyle}`}
              to={props.button_link}
            >
              {props.button_text}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  // const root = document.documentElement;

  const HDLogo = siteConfig.customFields.HDLogo;

  // Anmelde-Start: 01.01.2027, 10:00 Uhr (MEZ = UTC+1)
  const targetDate = new Date("2027-01-01T09:00:00.000Z").getTime();

  const anmeldeButton = (
    <div className={styles.buttons}>
      <div className={styles.button}>
        <Link
          className={`button button--primary button--lg  ${styles.floatingHeaderDivButtonStyle}`}
          to="https://heidelberg-triathlon-2027.racepedia.de/"
        >
          Anmeldung
        </Link>
      </div>
      {/* <div className={styles.button}>
        <Link
          className="button button--primary button--lg"
          to="https://larasch.de/fotoportal?1#9b7da5df-94b9-4610-abec-dda533e97b4f"
        >
          Race-Bilder
        </Link>
      </div> */}
    </div>
  );

  return (
    <header className={styles.header}>
      <video
        className={styles.headerBackgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        poster="img/header/no_img.jpg"
      >
        <source src="vids/hdtri_short.webm" type="video/webm" />
        <source
          src="https://github.com/heidelbergman-de/heidelbergman-de.github.io/raw/main/static/vids/HDMan_teaser.webm"
          type="video/webm"
        />
      </video>

      <div className={styles.headerBackground}>
        <div className={styles.headerImageContainer}>
          <img
            className={styles.headerImageLogo}
            src={HDLogo}
            alt="Heidelberg Triathlon Logo"
          />
        </div>

        <h1 className={styles.headerTagline}> Sonntag, 25. Juli 2027</h1>
        <h3 className={styles.headerSubTagline}>
          Anmelde-Start: 01.01.2027, 10:00 Uhr
        </h3>

        <CountdownTimer
          targetDate={targetDate}
          text=""
          expiredNotice={anmeldeButton}
        />

        <div className={styles.floatingHeaderDivGroup}>
          {floatingDivs.map((div, index) => (
            <FloatingDiv key={index} {...div} />
          ))}
        </div>
      </div>
    </header>
  );
}
