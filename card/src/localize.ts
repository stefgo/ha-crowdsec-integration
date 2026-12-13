/**
 * Translations of the card.
 *
 * A custom card does not get the integration's translations — those only reach
 * the config flow, the entities and the services. Everything the card itself
 * writes on screen therefore lives here.
 *
 * English is the fallback: a key missing in another language falls back to the
 * English text rather than showing the raw key.
 */

import type { HomeAssistant } from "./types";

export const EN = {
  "card.title": "CrowdSec bans",
  "card.counts": "{active} active · {expired} expired",
  "card.refresh": "Refresh",
  "card.refreshing": "Refreshing …",
  "card.last_poll": "Last successful poll",
  "card.dismiss": "Dismiss",
  "card.search": "Search IP, scenario, operator, country …",

  "status.active": "active",
  "status.expired": "expired",
  "status.all": "all",

  "origin_label.manual": "manual",
  "origin_label.blocklist": "blocklist",
  "origin_label.unknown": "unknown",

  "filter.unbannable": "unbannable",
  "filter.unbannable_hint": "Only rows this card can unban",

  "column.address": "Address",
  "column.type": "Type",
  "column.scenario": "Scenario",
  "column.country": "Country",
  "column.as": "Network operator",
  "column.origin": "Origin",
  "column.remaining": "Remaining",
  "column.action": "Action",

  "action.unban": "Unban",
  "action.unban_hint": "Remove this decision",
  "action.unban_all": "Remove all decisions for {ip}",
  "action.confirm": "Remove {target}?",
  "action.target_all": "all decisions for {ip}",
  "action.target_one": "the {type} for {ip}",
  "action.blocked_expired": "Already expired — nothing left to remove.",
  "action.blocked_remote":
    "Managed by the central API; a local delete would be undone on the next pull.",

  "detail.address": "Address",
  "detail.scope": "Scope",
  "detail.type": "Type",
  "detail.scenario": "Scenario",
  "detail.origin": "Origin",
  "detail.id": "Decision ID",
  "detail.duration": "Duration",
  "detail.expires": "Expires",
  "detail.first_seen": "First seen",
  "detail.country": "Country",
  "detail.as": "Network operator",
  "detail.as_number": "AS number",
  "detail.alerts": "Alerts 24 h",
  "detail.status": "Status",
  "detail.simulated": "{status} (simulated)",

  "empty.not_admin": "Only administrators can manage bans.",
  "empty.no_instance": "No CrowdSec instance configured.",
  "empty.no_match": "No decisions match the filter.",
  "empty.loading": "Loading …",

  "notice.unreachable":
    "The instance is currently unreachable — showing the last known state.",
  "notice.unavailable":
    "The decision list could not be read; only the 24 h history is shown.",
  "notice.truncated":
    "More alerts than one query returns — the history is incomplete.",
  "notice.rows_truncated":
    "More decisions than the card keeps — showing the ones expiring last.",
  "notice.removed": "Removed {count} decision(s).",
  "notice.removed_none":
    "CrowdSec removed nothing — the decision was already gone.",

  "error.entry_not_found": "This CrowdSec instance no longer exists.",
  "error.entry_not_loaded": "The CrowdSec instance is not loaded.",
  "error.not_ready": "The instance is still starting up.",
  "error.not_deletable":
    "Nothing to remove locally — the decision is managed centrally or covers the address as a range.",
  "error.invalid_target": "Not a valid IP address or CIDR range.",
  "error.invalid_duration": "Not a valid duration — use e.g. 4h, 30m or 1h30m.",
  "error.decisions_unavailable":
    "Without a bouncer API key it cannot be checked whether the decisions are managed centrally.",

  "unit.day": "d",
  "unit.hour": "h",
  "unit.minute": "m",
  "unit.second": "s",
  "value.expired": "expired",
  "value.none": "—",
  "scenario.manual": "manual: {reason}",

  "pager.previous": "‹ Previous",
  "pager.next": "Next ›",
  "pager.info": "{page} / {pages} · {total} rows",

  "editor.title": "Title",
  "editor.instance": "Instance",
  "editor.status": "Show",
  "editor.sort": "Sort by",
  "editor.page_size": "Rows per page",
  "editor.hide_filters": "Hide search and filters",
  "editor.status.active": "Active decisions",
  "editor.status.expired": "Expired bans (24 h)",
  "editor.status.all": "Everything",
  "editor.sort.seconds_left": "Remaining time",
  "editor.sort.value": "Address",
  "editor.sort.scenario": "Scenario",
  "editor.sort.country": "Country",
  "editor.sort.as_name": "Network operator",
  "editor.sort.origin": "Origin",
  "editor.sort.type": "Type",
  "lookup.title": "CrowdSec lookup",
  "lookup.placeholder": "IP address or CIDR range",
  "lookup.check": "Check",
  "lookup.checking": "Checking …",
  "lookup.blocked": "Blocked",
  "lookup.not_blocked": "Not blocked",
  "lookup.unknown":
    "The decision list could not be read — no statement possible.",
  "lookup.expires": "Comes free",
  "lookup.covered_by": "Covered by {ranges}",
  "lookup.covered_hint":
    "The address is not banned by name — it sits inside a banned range. That is why it does not appear in the ban table.",
  "lookup.decisions": "Decisions in force",
  "lookup.history": "Last 24 hours",
  "lookup.alerts": "{count} alerts",
  "lookup.no_alerts": "No alerts in the last 24 hours.",
  "lookup.alerts_unavailable": "The alert history could not be read.",
  "lookup.first_seen": "First seen",
  "lookup.last_seen": "Last seen",
  "lookup.scenarios": "Scenarios",
  "lookup.not_deletable":
    "No local decision names this address — what blocks it is managed centrally (a local delete would be undone on the next pull) or a range with its own row.",
  "lookup.ban": "Ban {ip} manually",
  "lookup.banning": "Banning …",
  "lookup.ban_duration": "Duration",
  "lookup.ban_reason": "Reason",
  "lookup.ban_confirm": "Ban {ip} for {duration}?",
  "lookup.banned": "{ip} is banned for {duration}.",
  "lookup.unbanned": "Removed {count} decision(s).",
  "editor.ban_duration": "Default ban duration",
  "editor.ban_reason": "Default ban reason",
  "editor.hide_ban": "Hide the ban controls",
} as const;

export type TranslationKey = keyof typeof EN;

const DE: Partial<Record<TranslationKey, string>> = {
  "card.title": "CrowdSec-Sperren",
  "card.counts": "{active} aktiv · {expired} abgelaufen",
  "card.refresh": "Aktualisieren",
  "card.refreshing": "Wird aktualisiert …",
  "card.last_poll": "Letzte erfolgreiche Abfrage",
  "card.dismiss": "Ausblenden",
  "card.search": "IP, Szenario, Betreiber, Land suchen …",

  "status.active": "aktiv",
  "status.expired": "abgelaufen",
  "status.all": "alle",

  "origin_label.manual": "manuell",
  "origin_label.blocklist": "Blockliste",
  "origin_label.unknown": "unbekannt",

  "filter.unbannable": "entsperrbar",
  "filter.unbannable_hint": "Nur Einträge, die diese Karte entsperren kann",

  "column.address": "Adresse",
  "column.type": "Typ",
  "column.scenario": "Szenario",
  "column.country": "Land",
  "column.as": "Netzblock-Betreiber",
  "column.origin": "Herkunft",
  "column.remaining": "Restlaufzeit",
  "column.action": "Aktion",

  "action.unban": "Entsperren",
  "action.unban_hint": "Diese Entscheidung entfernen",
  "action.unban_all": "Alle Entscheidungen für {ip} entfernen",
  "action.confirm": "{target} entfernen?",
  "action.target_all": "Alle Entscheidungen für {ip}",
  "action.target_one": "Die Entscheidung „{type}“ für {ip}",
  "action.blocked_expired":
    "Bereits abgelaufen — es ist nichts mehr zu entfernen.",
  "action.blocked_remote":
    "Wird zentral verwaltet; ein lokales Löschen wäre beim nächsten Abgleich wieder rückgängig.",

  "detail.address": "Adresse",
  "detail.scope": "Geltungsbereich",
  "detail.type": "Typ",
  "detail.scenario": "Szenario",
  "detail.origin": "Herkunft",
  "detail.id": "Entscheidungs-ID",
  "detail.duration": "Dauer",
  "detail.expires": "Läuft ab",
  "detail.first_seen": "Zuerst gesehen",
  "detail.country": "Land",
  "detail.as": "Netzblock-Betreiber",
  "detail.as_number": "AS-Nummer",
  "detail.alerts": "Alarme 24 h",
  "detail.status": "Status",
  "detail.simulated": "{status} (simuliert)",

  "empty.not_admin": "Nur Administratoren können Sperren verwalten.",
  "empty.no_instance": "Keine CrowdSec-Instanz eingerichtet.",
  "empty.no_match": "Keine Entscheidung passt zum Filter.",
  "empty.loading": "Wird geladen …",

  "notice.unreachable":
    "Die Instanz ist derzeit nicht erreichbar — angezeigt wird der letzte bekannte Stand.",
  "notice.unavailable":
    "Die Entscheidungsliste konnte nicht gelesen werden; gezeigt wird nur die 24-h-Historie.",
  "notice.truncated":
    "Mehr Alarme, als eine Abfrage liefert — die Historie ist unvollständig.",
  "notice.rows_truncated":
    "Mehr Entscheidungen, als die Card vorhält — gezeigt werden die zuletzt ablaufenden.",
  "notice.removed": "{count} Entscheidung(en) entfernt.",
  "notice.removed_none":
    "CrowdSec hat nichts entfernt — die Entscheidung war bereits weg.",

  "error.entry_not_found": "Diese CrowdSec-Instanz existiert nicht mehr.",
  "error.entry_not_loaded": "Die CrowdSec-Instanz ist nicht geladen.",
  "error.not_ready": "Die Instanz startet noch.",
  "error.not_deletable":
    "Lokal gibt es nichts zu entfernen — die Entscheidung wird zentral verwaltet oder erfasst die Adresse als Bereich.",
  "error.invalid_target": "Keine gültige IP-Adresse und kein gültiger CIDR-Bereich.",
  "error.invalid_duration": "Keine gültige Dauer — z. B. 4h, 30m oder 1h30m.",
  "error.decisions_unavailable":
    "Ohne Bouncer-API-Key lässt sich nicht prüfen, ob die Entscheidungen zentral verwaltet werden.",

  "unit.day": "T",
  "unit.hour": "Std",
  "unit.minute": "Min",
  "unit.second": "Sek",
  "value.expired": "abgelaufen",
  "value.none": "—",
  "scenario.manual": "manuell: {reason}",

  "pager.previous": "‹ Zurück",
  "pager.next": "Weiter ›",
  "pager.info": "{page} / {pages} · {total} Einträge",

  "editor.title": "Titel",
  "editor.instance": "Instanz",
  "editor.status": "Anzeigen",
  "editor.sort": "Sortieren nach",
  "editor.page_size": "Zeilen pro Seite",
  "editor.hide_filters": "Suche und Filter ausblenden",
  "editor.status.active": "Aktive Entscheidungen",
  "editor.status.expired": "Abgelaufene Sperren (24 h)",
  "editor.status.all": "Alles",
  "editor.sort.seconds_left": "Restlaufzeit",
  "editor.sort.value": "Adresse",
  "editor.sort.scenario": "Szenario",
  "editor.sort.country": "Land",
  "editor.sort.as_name": "Netzblock-Betreiber",
  "editor.sort.origin": "Herkunft",
  "editor.sort.type": "Typ",
  "lookup.title": "CrowdSec-Abfrage",
  "lookup.placeholder": "IP-Adresse oder CIDR-Bereich",
  "lookup.check": "Prüfen",
  "lookup.checking": "Wird geprüft …",
  "lookup.blocked": "Gesperrt",
  "lookup.not_blocked": "Nicht gesperrt",
  "lookup.unknown":
    "Die Entscheidungsliste konnte nicht gelesen werden — keine Aussage möglich.",
  "lookup.expires": "Wird frei",
  "lookup.covered_by": "Abgedeckt durch {ranges}",
  "lookup.covered_hint":
    "Die Adresse ist nicht namentlich gesperrt — sie liegt in einem gesperrten Bereich. Deshalb taucht sie in der Ban-Tabelle nicht auf.",
  "lookup.decisions": "Geltende Entscheidungen",
  "lookup.history": "Letzte 24 Stunden",
  "lookup.alerts": "{count} Alarme",
  "lookup.no_alerts": "Keine Alarme in den letzten 24 Stunden.",
  "lookup.alerts_unavailable":
    "Die Alarm-Historie konnte nicht gelesen werden.",
  "lookup.first_seen": "Zuerst gesehen",
  "lookup.last_seen": "Zuletzt gesehen",
  "lookup.scenarios": "Szenarien",
  "lookup.not_deletable":
    "Keine lokale Entscheidung nennt diese Adresse — gesperrt ist sie zentral (ein lokales Löschen würde beim nächsten Abgleich rückgängig gemacht) oder durch einen Bereich mit eigener Zeile.",
  "lookup.ban": "Sperre {ip} manuell",
  "lookup.banning": "Wird gesperrt …",
  "lookup.ban_duration": "Dauer",
  "lookup.ban_reason": "Grund",
  "lookup.ban_confirm": "{ip} für {duration} sperren?",
  "lookup.banned": "{ip} ist für {duration} gesperrt.",
  "lookup.unbanned": "{count} Entscheidung(en) entfernt.",
  "editor.ban_duration": "Standard-Sperrdauer",
  "editor.ban_reason": "Standard-Grund",
  "editor.hide_ban": "Sperr-Bedienelemente ausblenden",
};

export const EU = {
  "card.title": "CrowdSec-en blokeoak",
  "card.counts": "{active} aktibo · {expired} iraungita",
  "card.refresh": "Freskatu",
  "card.refreshing": "Freskatzen …",
  "card.last_poll": "Azken galdeketa arrakastatsua",
  "card.dismiss": "Baztertu",
  "card.search": "Bilatu IPa, eszenatokia, operadorea, herrialdea …",
  "status.active": "aktibo",
  "status.expired": "iraungita",
  "status.all": "guztiak",
  "origin_label.manual": "eskuzkoa",
  "origin_label.blocklist": "blokeo-zerrenda",
  "origin_label.unknown": "ezezaguna",
  "filter.unbannable": "desblokeagarriak",
  "filter.unbannable_hint": "Txartel honetatik desblokea daitezkeen lerroak soilik",
  "column.address": "Helbidea",
  "column.type": "Mota",
  "column.scenario": "Eszenatokia",
  "column.country": "Herrialdea",
  "column.as": "Sare-operadorea",
  "column.origin": "Jatorria",
  "column.remaining": "Geratzen den denbora",
  "column.action": "Ekintza",
  "action.unban": "Desblokeatu",
  "action.unban_hint": "Ezabatu erabaki hau",
  "action.unban_all": "Ezabatu {ip} helbidearen erabaki guztiak",
  "action.confirm": "Ezabatu {target}?",
  "action.target_all": "{ip} helbidearen erabaki guztiak",
  "action.target_one": "{ip} helbidearen {type} motako erabakia",
  "action.blocked_expired": "Dagoeneko iraungi da: ez dago ezer ezabatzeko.",
  "action.blocked_remote": "API zentralak kudeatzen du; tokian ezabatuz gero, hurrengo sinkronizazioan leheneratuko da.",
  "detail.address": "Helbidea",
  "detail.scope": "Esparrua",
  "detail.type": "Mota",
  "detail.scenario": "Eszenatokia",
  "detail.origin": "Jatorria",
  "detail.id": "Erabakiaren IDa",
  "detail.duration": "Iraupena",
  "detail.expires": "Iraungitze-unea",
  "detail.first_seen": "Lehen detekzioa",
  "detail.country": "Herrialdea",
  "detail.as": "Sare-operadorea",
  "detail.as_number": "AS zenbakia",
  "detail.alerts": "Alertak 24 h-an",
  "detail.status": "Egoera",
  "detail.simulated": "{status} (simulatua)",
  "empty.not_admin": "Administratzaileek soilik kudea ditzakete blokeoak.",
  "empty.no_instance": "Ez dago CrowdSec instantziarik konfiguratuta.",
  "empty.no_match": "Ez dago iragazkiarekin bat datorren erabakirik.",
  "empty.loading": "Kargatzen …",
  "notice.unreachable": "Une honetan ezin da instantziara iritsi; ezagutzen den azken egoera erakusten da.",
  "notice.unavailable": "Ezin izan da erabakien zerrenda irakurri; 24 h-ko historia soilik erakusten da.",
  "notice.truncated": "Kontsulta bakar batek itzultzen dituenak baino alerta gehiago daude: historia ez dago osorik.",
  "notice.rows_truncated": "Txartelak gordetzen dituenak baino erabaki gehiago daude: beranduen iraungiko direnak erakusten dira.",
  "notice.removed": "Ezabatutako erabakiak: {count}.",
  "notice.removed_none": "CrowdSec-ek ez du ezer ezabatu: erabakia ez zegoen jada.",
  "error.entry_not_found": "CrowdSec instantzia hau ez dago jada.",
  "error.entry_not_loaded": "CrowdSec instantzia ez dago kargatuta.",
  "error.not_ready": "Instantzia abiarazten ari da oraindik.",
  "error.not_deletable": "Ez dago ezer tokian ezabatzeko: erabakia zentralizatuta kudeatzen da edo helbidea barruti baten barruan dago.",
  "error.invalid_target": "Ez da baliozko IP helbide edo CIDR barruti bat.",
  "error.invalid_duration": "Iraupena baliogabea da: erabili, adibidez, 4h, 30m edo 1h30m.",
  "error.decisions_unavailable": "Bouncer-aren API gakorik gabe, ezin da egiaztatu erabakiak zentralizatuta kudeatzen diren.",
  "unit.day": "d",
  "unit.hour": "h",
  "unit.minute": "m",
  "unit.second": "s",
  "value.expired": "iraungita",
  "value.none": "—",
  "scenario.manual": "eskuzkoa: {reason}",
  "pager.previous": "‹ Aurrekoa",
  "pager.next": "Hurrengoa ›",
  "pager.info": "{page} / {pages} · {total} lerro",
  "editor.title": "Izenburua",
  "editor.instance": "Instantzia",
  "editor.status": "Erakutsi",
  "editor.sort": "Ordenatzeko irizpidea",
  "editor.page_size": "Lerroak orrialdeko",
  "editor.hide_filters": "Ezkutatu bilaketa eta iragazkiak",
  "editor.status.active": "Erabaki aktiboak",
  "editor.status.expired": "Iraungitako blokeoak (24 h)",
  "editor.status.all": "Guztia",
  "editor.sort.seconds_left": "Geratzen den denbora",
  "editor.sort.value": "Helbidea",
  "editor.sort.scenario": "Eszenatokia",
  "editor.sort.country": "Herrialdea",
  "editor.sort.as_name": "Sare-operadorea",
  "editor.sort.origin": "Jatorria",
  "editor.sort.type": "Mota",
  "lookup.title": "CrowdSec-en kontsulta",
  "lookup.placeholder": "IP helbidea edo CIDR barrutia",
  "lookup.check": "Egiaztatu",
  "lookup.checking": "Egiaztatzen …",
  "lookup.blocked": "Blokeatuta",
  "lookup.not_blocked": "Blokeatu gabe",
  "lookup.unknown": "Ezin izan da erabakien zerrenda irakurri: ezin da egoera zehaztu.",
  "lookup.expires": "Blokeoaren amaiera",
  "lookup.covered_by": "Barruti hauetan sartzen da: {ranges}",
  "lookup.covered_hint": "Helbidea ez dago banaka blokeatuta; blokeatutako barruti baten barruan dago. Horregatik ez da blokeo-taulan agertzen.",
  "lookup.decisions": "Indarrean dauden erabakiak",
  "lookup.history": "Azken 24 orduak",
  "lookup.alerts": "{count} alerta",
  "lookup.no_alerts": "Ez dago alertarik azken 24 orduetan.",
  "lookup.alerts_unavailable": "Ezin izan da alerten historia irakurri.",
  "lookup.first_seen": "Lehen detekzioa",
  "lookup.last_seen": "Azken detekzioa",
  "lookup.scenarios": "Eszenatokiak",
  "lookup.not_deletable": "Tokiko erabakiek ez dute helbide hau berariaz aipatzen: zentralizatuta kudeatzen den erabaki batek (tokian ezabatuz gero, hurrengo sinkronizazioan leheneratuko da) edo bere lerroa duen barruti batek blokeatzen du.",
  "lookup.ban": "Blokeatu {ip} helbidea eskuz",
  "lookup.banning": "Blokeatzen …",
  "lookup.ban_duration": "Iraupena",
  "lookup.ban_reason": "Arrazoia",
  "lookup.ban_confirm": "Blokeatu {ip} helbidea denbora-tarte honetan: {duration}?",
  "lookup.banned": "{ip} helbidea blokeatuta dago denbora-tarte honetan: {duration}.",
  "lookup.unbanned": "Ezabatutako erabakiak: {count}.",
  "editor.ban_duration": "Blokeoaren iraupen lehenetsia",
  "editor.ban_reason": "Blokeoaren arrazoi lehenetsia",
  "editor.hide_ban": "Ezkutatu blokeo-kontrolak"
};

export const TRANSLATIONS: Record<
  string,
  Partial<Record<TranslationKey, string>>
> = {
  en: EN,
  de: DE,
  eu: EU,
};

/** The language Home Assistant is set to, reduced to what the card knows. */
export function cardLanguage(hass?: HomeAssistant): string {
  // "de-DE" and "de" have to end up at the same table.
  const raw = hass?.locale?.language ?? hass?.language ?? "en";
  const base = raw.toLowerCase().split("-")[0];
  return base in TRANSLATIONS ? base : "en";
}

export type Localizer = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

/** Build the lookup for one language, with English underneath. */
export function createLocalizer(hass?: HomeAssistant): Localizer {
  const table = TRANSLATIONS[cardLanguage(hass)] ?? EN;
  return (key, params) => {
    const template = table[key] ?? EN[key] ?? key;
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  };
}
