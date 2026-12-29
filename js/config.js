// By default, Klaro will load the config from a global "klaroConfig" variable.
// You can change this by specifying the "data-config" attribute on your
// script tag, e.g. like this:
// <script src="klaro.js" data-config="myConfigVariableName" />
// You can also disable auto-loading of the consent notice by adding
// data-no-auto-load=true to the script tag.
var klaroConfig = {
  version: 1,

  // You can customize the ID of the DIV element that Klaro will create
  // when starting up. If undefined, Klaro will use 'klaro'.
  elementID: "klaro",

  // How Klaro should store the user's preferences. It can be either 'cookie'
  // or 'localStorage'. If undefined, Klaro will use 'cookie'.
  storageMethod: "cookie",

  // You can customize the name of the cookie/key that Klaro uses for storing
  // user consent decisions.
  storageName: "klaro",

  // You can also set a custom expiration time for the Klaro cookie.
  // By default, it will expire after 120 days.
  cookieExpiresAfterDays: 120,

  // Put a link to your privacy policy here (relative or absolute).
  privacyPolicy: "/Datenschutz/",

  // Defines the default state for applications (true=enabled by default).
  default: false,

  // If "mustConsent" is set to true, Klaro will directly display the consent
  // manager modal and not allow the user to close it before having actively
  // consented or declined the use of third-party apps.
  mustConsent: false,

  // Show "Accept all" button in the modal and make the notice accept button
  // accept all services instead of saving default (false) values.
  acceptAll: true,

  // Show the decline-all button on notice and modal.
  hideDeclineAll: false,

  // Show the "Einstellungen" link on the notice banner.
  hideLearnMore: false,

  // Show services directly in the modal without collapsing them by purpose.
  groupByPurpose: false,

  // You can define the UI language directly here.
  lang: "de",

  purposeOrder: ["maps", "videos"],

  translations: {
    de: {
      ok: "Alle akzeptieren",
      decline: "Alle ablehnen",
      acceptAll: "Alle akzeptieren",
      acceptSelected: "Ausgewählte akzeptieren",
      save: "Speichern",
      consentNotice: {
        description:
          "Wir möchten externe Inhalte für {purposes} einbinden. Dabei werden Daten an Drittanbieter übertragen. Mehr Informationen finden Sie in unserer {privacyPolicy}. Sie können Ihre Einwilligung jederzeit ändern oder widerrufen.",
        learnMore: "Einstellungen",
        changeDescription:
          "Seit Ihrem letzten Besuch gab es Änderungen bei den externen Diensten. Bitte aktualisieren Sie Ihre Auswahl.",
      },
      consentModal: {
        title: "Cookie- & Datenschutzeinstellungen",
        description:
          "Hier können Sie festlegen, welche externen Dienste auf dieser Website geladen werden dürfen. Ohne Ihre Zustimmung werden diese Inhalte blockiert.",
      },
      purposes: {
        maps: {
          title: "Karten",
        },
        videos: {
          title: "Videos",
        },
      },
      googlemaps: {
        title: "Google Maps",
        description:
          "Ermöglicht die Anzeige der interaktiven Streckenkarte von Google Maps (Google LLC).",
      },
      youtube: {
        title: "YouTube",
        description:
          "Ermöglicht die Wiedergabe eingebetteter Videos von YouTube (Google LLC).",
      },
    },
  },

  // This is a list of third-party services that Klaro will manage for you.
  services: [
    {
      name: "googlemaps",
      title: "Google Maps",
      purposes: ["maps"],
      default: false,
    },
    {
      name: "youtube",
      title: "YouTube",
      purposes: ["videos"],
      default: false,
    },
  ],
};
