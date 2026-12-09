/** Ambiance of the home screen scene: season and time of day (weather comes with issue #37). */

export type Hemisphere = "north" | "south";
export type Season = "printemps" | "ete" | "automne" | "hiver";
export type Moment = "jour" | "nuit";
export type Ambiance = { season: Season; moment: Moment };

// shortcut: fixed day window, replace with real sunrise and sunset times in #37.
const DAY_START_HOUR = 7;
const NIGHT_START_HOUR = 20;

/* Meteorological seasons of the northern hemisphere, January first. */
const NORTHERN_SEASONS: Season[] = [
  "hiver",
  "hiver",
  "printemps",
  "printemps",
  "printemps",
  "ete",
  "ete",
  "ete",
  "automne",
  "automne",
  "automne",
  "hiver",
];

/*
 * Time zones south of the equator. Browsers may report legacy names (America/Buenos_Aires).
 * shortcut: hand-written list, a missing zone falls back to north; #37 brings real coordinates.
 */
const SOUTHERN_ZONES =
  /^(Australia|Antarctica|America\/Argentina)\/|^(America\/(Araguaina|Asuncion|Bahia|Buenos_Aires|Campo_Grande|Catamarca|Cordoba|Cuiaba|Eirunepe|Fortaleza|Guayaquil|Jujuy|La_Paz|Lima|Maceio|Manaus|Mendoza|Montevideo|Noronha|Porto_Velho|Punta_Arenas|Recife|Rio_Branco|Santiago|Sao_Paulo)|Africa\/(Blantyre|Bujumbura|Dar_es_Salaam|Gaborone|Harare|Johannesburg|Kigali|Kinshasa|Luanda|Lubumbashi|Lusaka|Maputo|Maseru|Mbabane|Windhoek)|Asia\/(Dili|Jakarta|Jayapura|Makassar)|Atlantic\/Stanley|Indian\/(Antananarivo|Mauritius|Reunion)|Pacific\/(Apia|Auckland|Chatham|Easter|Efate|Fiji|Guadalcanal|Noumea|Port_Moresby|Tahiti|Tongatapu))$/;

export function hemisphereFromTimeZone(timeZone: string): Hemisphere {
  return SOUTHERN_ZONES.test(timeZone) ? "south" : "north";
}

/** Season and moment for the local time of `date`. */
export function chooseAmbiance(date: Date, hemisphere: Hemisphere): Ambiance {
  const month = (date.getMonth() + (hemisphere === "south" ? 6 : 0)) % 12;
  const hour = date.getHours();
  return {
    season: NORTHERN_SEASONS[month],
    moment: hour >= DAY_START_HOUR && hour < NIGHT_START_HOUR ? "jour" : "nuit",
  };
}

/** Illustration used without weather data: the sunny variant ("degage", clear sky, in winter). */
export function ambianceImage({ season, moment }: Ambiance): string {
  const weather = season === "hiver" ? "degage" : "soleil";
  return `/illustrations/accueil/accueil_${season}-${weather}_${moment}.webp`;
}
