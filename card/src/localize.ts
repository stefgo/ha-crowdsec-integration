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

export const ES = {
  "card.title": "Bloqueos de CrowdSec",
  "card.counts": "{active} activos · {expired} caducados",
  "card.refresh": "Actualizar",
  "card.refreshing": "Actualizando …",
  "card.last_poll": "Último sondeo correcto",
  "card.dismiss": "Descartar",
  "card.search": "Buscar IP, escenario, operador, país …",
  "status.active": "activo",
  "status.expired": "caducado",
  "status.all": "todos",
  "origin_label.manual": "manual",
  "origin_label.blocklist": "lista de bloqueo",
  "origin_label.unknown": "desconocido",
  "filter.unbannable": "desbloqueables",
  "filter.unbannable_hint": "Solo las filas que esta tarjeta puede desbloquear",
  "column.address": "Dirección",
  "column.type": "Tipo",
  "column.scenario": "Escenario",
  "column.country": "País",
  "column.as": "Operador de red",
  "column.origin": "Origen",
  "column.remaining": "Tiempo restante",
  "column.action": "Acción",
  "action.unban": "Desbloquear",
  "action.unban_hint": "Eliminar esta decisión",
  "action.unban_all": "Eliminar todas las decisiones de {ip}",
  "action.confirm": "¿Eliminar {target}?",
  "action.target_all": "todas las decisiones de {ip}",
  "action.target_one": "la decisión de tipo {type} para {ip}",
  "action.blocked_expired": "Ya ha caducado: no queda nada que eliminar.",
  "action.blocked_remote": "Lo gestiona la API central; si se elimina localmente, se restaurará en la siguiente sincronización.",
  "detail.address": "Dirección",
  "detail.scope": "Ámbito",
  "detail.type": "Tipo",
  "detail.scenario": "Escenario",
  "detail.origin": "Origen",
  "detail.id": "ID de la decisión",
  "detail.duration": "Duración",
  "detail.expires": "Caduca",
  "detail.first_seen": "Primera detección",
  "detail.country": "País",
  "detail.as": "Operador de red",
  "detail.as_number": "Número de AS",
  "detail.alerts": "Alertas en 24 h",
  "detail.status": "Estado",
  "detail.simulated": "{status} (simulado)",
  "empty.not_admin": "Solo los administradores pueden gestionar los bloqueos.",
  "empty.no_instance": "No hay ninguna instancia de CrowdSec configurada.",
  "empty.no_match": "Ninguna decisión coincide con el filtro.",
  "empty.loading": "Cargando …",
  "notice.unreachable": "No se puede acceder a la instancia en este momento; se muestra el último estado conocido.",
  "notice.unavailable": "No se ha podido leer la lista de decisiones; solo se muestra el historial de 24 h.",
  "notice.truncated": "Hay más alertas de las que devuelve una consulta: el historial está incompleto.",
  "notice.rows_truncated": "Hay más decisiones de las que conserva la tarjeta: se muestran las que caducan más tarde.",
  "notice.removed": "Decisiones eliminadas: {count}.",
  "notice.removed_none": "CrowdSec no ha eliminado nada: la decisión ya no existía.",
  "error.entry_not_found": "Esta instancia de CrowdSec ya no existe.",
  "error.entry_not_loaded": "La instancia de CrowdSec no está cargada.",
  "error.not_ready": "La instancia todavía se está iniciando.",
  "error.not_deletable": "No hay nada que eliminar localmente: la decisión se gestiona de forma centralizada o incluye la dirección en un rango.",
  "error.invalid_target": "No es una dirección IP ni un rango CIDR válidos.",
  "error.invalid_duration": "La duración no es válida: usa, p. ej., 4h, 30m o 1h30m.",
  "error.decisions_unavailable": "Sin una clave de API de bouncer no se puede comprobar si las decisiones se gestionan de forma centralizada.",
  "unit.day": "d",
  "unit.hour": "h",
  "unit.minute": "m",
  "unit.second": "s",
  "value.expired": "caducado",
  "value.none": "—",
  "scenario.manual": "manual: {reason}",
  "pager.previous": "‹ Anterior",
  "pager.next": "Siguiente ›",
  "pager.info": "{page} / {pages} · {total} filas",
  "editor.title": "Título",
  "editor.instance": "Instancia",
  "editor.status": "Mostrar",
  "editor.sort": "Ordenar por",
  "editor.page_size": "Filas por página",
  "editor.hide_filters": "Ocultar búsqueda y filtros",
  "editor.status.active": "Decisiones activas",
  "editor.status.expired": "Bloqueos caducados (24 h)",
  "editor.status.all": "Todo",
  "editor.sort.seconds_left": "Tiempo restante",
  "editor.sort.value": "Dirección",
  "editor.sort.scenario": "Escenario",
  "editor.sort.country": "País",
  "editor.sort.as_name": "Operador de red",
  "editor.sort.origin": "Origen",
  "editor.sort.type": "Tipo",
  "lookup.title": "Consulta de CrowdSec",
  "lookup.placeholder": "Dirección IP o rango CIDR",
  "lookup.check": "Comprobar",
  "lookup.checking": "Comprobando …",
  "lookup.blocked": "Bloqueado",
  "lookup.not_blocked": "Sin bloquear",
  "lookup.unknown": "No se ha podido leer la lista de decisiones: no se puede determinar el estado.",
  "lookup.expires": "Fin del bloqueo",
  "lookup.covered_by": "Incluido en {ranges}",
  "lookup.covered_hint": "La dirección no está bloqueada de forma individual, sino que pertenece a un rango bloqueado. Por eso no aparece en la tabla de bloqueos.",
  "lookup.decisions": "Decisiones vigentes",
  "lookup.history": "Últimas 24 horas",
  "lookup.alerts": "{count} alertas",
  "lookup.no_alerts": "No hay alertas en las últimas 24 horas.",
  "lookup.alerts_unavailable": "No se ha podido leer el historial de alertas.",
  "lookup.first_seen": "Primera detección",
  "lookup.last_seen": "Última detección",
  "lookup.scenarios": "Escenarios",
  "lookup.not_deletable": "Ninguna decisión local identifica esta dirección: la bloquea una decisión gestionada de forma centralizada (si se elimina localmente, se restaurará en la siguiente sincronización) o un rango con su propia fila.",
  "lookup.ban": "Bloquear {ip} manualmente",
  "lookup.banning": "Bloqueando …",
  "lookup.ban_duration": "Duración",
  "lookup.ban_reason": "Motivo",
  "lookup.ban_confirm": "¿Bloquear {ip} durante {duration}?",
  "lookup.banned": "{ip} está bloqueada durante {duration}.",
  "lookup.unbanned": "Decisiones eliminadas: {count}.",
  "editor.ban_duration": "Duración de bloqueo predeterminada",
  "editor.ban_reason": "Motivo de bloqueo predeterminado",
  "editor.hide_ban": "Ocultar los controles de bloqueo"
};

export const TRANSLATIONS: Record<
  string,
  Partial<Record<TranslationKey, string>>
> = {
  en: EN,
  de: DE,
  es: ES,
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
