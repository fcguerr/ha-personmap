/* HA PersonMap - Home Assistant Lovelace card */
const CARD_TYPE = "ha-personmap";
const CARD_VERSION = "0.4.13";

const DEFAULTS = {
  show_avatar: true,
  show_battery: true,
  show_location: true,
  show_work_eta: true,
  show_map: true,
  show_map_controls: false,
  name: "",
  person_secondary_info: "last-updated",
  battery_entity: "",
  battery_charging_entity: "",
  battery_secondary_info: "last-updated",
  work_label: "Trabalho",
  work_eta_entity: "",
  work_eta_decimals: 0,
  work_secondary_info: "last-updated",
  battery_icon: "",
  location_icon: "mdi:map-marker",
  work_icon: "mdi:routes-clock",
  card_height: 190,
  details_gap: 14,
  name_font_size: 14,
  battery_font_size: 12,
  location_font_size: 12,
  work_font_size: 12,
  secondary_font_size: 10,
  map_zoom: 14,
  map_style: "default",
  auto_fit: true,
  tap_action: "more-info",
};

const CARD_STYLES = [
  ":host{display:block;min-width:0;color:var(--primary-text-color)}",
  "ha-card{overflow:hidden;border-radius:var(--ha-card-border-radius,16px);background:var(--ha-card-background,var(--card-background-color));}",
  ".person-card{display:flex;align-items:stretch;width:100%;height:var(--personmap-height,190px);min-height:140px;box-sizing:border-box;overflow:hidden}",
  ".person-panel{display:flex;flex:1 1 62%;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:8px;min-width:0;height:100%;box-sizing:border-box;padding:10px 12px;cursor:pointer;overflow:hidden}",
  ".avatar-wrap{width:44px;height:44px;flex:0 0 44px;align-self:center;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;border:2px solid var(--primary-color);box-sizing:border-box;background:var(--secondary-background-color)}",
  ".avatar-wrap[hidden]{display:none!important}",
  ".avatar{width:100%;height:100%;object-fit:cover;display:block}",
  ".avatar-fallback{--mdc-icon-size:28px;color:var(--secondary-text-color)}",
  ".details{display:flex;flex:1 1 auto;flex-direction:column;justify-content:flex-start;gap:var(--personmap-details-gap,14px);width:100%;min-width:0;box-sizing:border-box;overflow:hidden}",
  ".headline{font-size:14px;line-height:1.2;font-weight:700;color:var(--primary-text-color);white-space:normal;overflow-wrap:anywhere}",
  ".rows{display:flex;flex-direction:column;gap:6px;min-width:0;overflow:hidden}",
  ".data-row{display:flex;align-items:flex-start;gap:6px;min-width:0;font-size:12px;line-height:1.2;color:var(--primary-text-color);border-radius:6px;padding:2px 3px;margin:-2px -3px;cursor:pointer;transition:background .12s ease}",
  ".data-row:hover,.data-row:focus-visible{background:var(--secondary-background-color);outline:none}",
  ".data-row[hidden]{display:none}",
  ".data-icon{--mdc-icon-size:15px;flex:0 0 15px;color:var(--success-color,var(--primary-color));margin-top:1px}",
  ".data-content{display:flex;flex:1;flex-direction:column;gap:2px;min-width:0;overflow:hidden}",
  ".data-main{display:flex;align-items:baseline;gap:5px;min-width:0;flex-wrap:wrap}",
  ".data-label{font-weight:500;min-width:0;overflow-wrap:anywhere}",
  ".data-label:empty{display:none}",
  ".data-value{font-weight:400;min-width:0;overflow-wrap:anywhere;color:var(--secondary-text-color)}",
  ".secondary-info{font-size:10px;line-height:1.15;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".secondary-info[hidden]{display:none}",
  ".secondary-info ha-relative-time{color:inherit}",
  ".map-wrap{position:relative;flex:0 0 38%;min-width:110px;width:38%;height:100%;min-height:0;align-self:stretch;overflow:hidden;border-left:1px solid var(--divider-color);box-sizing:border-box;background:var(--secondary-background-color)}",
  ".map-wrap[hidden]{display:none}",
  ".map-wrap> *{display:block;width:100%;height:100%;min-height:0;max-height:100%;--ha-card-border-radius:0;--ha-card-box-shadow:none;--ha-card-border-width:0}",
  ".map-placeholder{height:100%;min-height:0;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;text-align:center;color:var(--secondary-text-color);background:var(--secondary-background-color)}",
  "@media(max-width:480px){.person-panel{flex-basis:60%;gap:7px;padding:9px 9px}.map-wrap{flex-basis:40%;width:40%;min-width:100px}.avatar-wrap{width:40px;height:40px;flex-basis:40px}.avatar-fallback{--mdc-icon-size:25px}.details{gap:var(--personmap-details-gap,14px)}.rows{gap:5px}.headline{font-size:13px}.data-row{font-size:11px;gap:5px}.data-icon{--mdc-icon-size:14px;flex-basis:14px}.secondary-info{font-size:9px}}",
  "@media(prefers-reduced-motion:no-preference){.person-panel{transition:background .15s ease}.person-panel:hover{background:var(--secondary-background-color)}}",
].join("\n");



const MAP_CARD_STYLES = [
  ":host{display:block!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important}",
  "ha-card{display:flex!important;flex-direction:column!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;padding:0!important;overflow:hidden!important}",
  "#root{position:relative!important;display:block!important;flex:1 1 auto!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;padding-bottom:0!important;overflow:hidden!important}",
  "ha-map{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;min-height:0!important}",
  "#buttons{display:none!important;visibility:hidden!important;pointer-events:none!important}",
].join("\n");

const MAP_ENGINE_STYLES = [
  ".leaflet-control-zoom{display:none!important;visibility:hidden!important}",
  ".maplibregl-ctrl-top-left .maplibregl-ctrl-group{display:none!important;visibility:hidden!important}",
  ".maplibregl-ctrl-top-right .maplibregl-ctrl-group{display:none!important;visibility:hidden!important}",
  ".maplibregl-ctrl-attrib.maplibregl-compact:not(.maplibregl-compact-show) .maplibregl-ctrl-attrib-inner{display:none!important}",
  ".maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-button{display:block!important;visibility:visible!important}",
].join("\n");


class HaPersonmapCard extends HTMLElement {
  constructor() {
    super();
    this._config = null;
    this._hass = null;
    this._mapCard = null;
    this._mapSignature = "";
    this._mapLoading = false;
    this._mapResizeObserver = null;
    this._mapMutationObserver = null;
    this._root = this.attachShadow({ mode: "open" });
    this._build();
  }

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error("HA PersonMap: select a person entity in the card editor.");
    }
    this._config = Object.assign({}, DEFAULTS, config);
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._mapCard) {
      this._mapCard.hass = this._hass;
      this._applyMapPresentation();
    }
    this._updateValues();
  }

  get hass() {
    return this._hass;
  }

  static getConfigElement() {
    return document.createElement("ha-personmap-editor");
  }

  static getStubConfig(hass) {
    const firstPerson = hass && hass.states
      ? Object.keys(hass.states).find((entityId) => entityId.startsWith("person."))
      : "";
    return Object.assign({}, DEFAULTS, { entity: firstPerson || "" });
  }

  getCardSize() {
    const height = Number(this._config && this._config.card_height) || DEFAULTS.card_height;
    return Math.max(3, Math.ceil(height / 50));
  }

  disconnectedCallback() {
    if (this._mapResizeObserver) this._mapResizeObserver.disconnect();
    if (this._mapMutationObserver) this._mapMutationObserver.disconnect();
  }

  _build() {
    const style = document.createElement("style");
    style.textContent = CARD_STYLES;

    this._haCard = document.createElement("ha-card");
    this._layout = document.createElement("div");
    this._layout.className = "person-card";

    this._panel = document.createElement("div");
    this._panel.className = "person-panel";
    this._panel.setAttribute("role", "button");
    this._panel.setAttribute("tabindex", "0");
    this._panel.addEventListener("click", () => this._handleTap());
    this._panel.addEventListener("keydown", (event) => {
      if (event.target === this._panel && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        this._handleTap();
      }
    });

    this._avatarWrap = document.createElement("div");
    this._avatarWrap.className = "avatar-wrap";
    this._avatar = document.createElement("img");
    this._avatar.className = "avatar";
    this._avatar.alt = "";
    this._avatar.hidden = true;
    this._avatarFallback = document.createElement("ha-icon");
    this._avatarFallback.className = "avatar-fallback";
    this._avatarFallback.icon = "mdi:account";
    this._avatarWrap.append(this._avatar, this._avatarFallback);
    this._avatarWrap.setAttribute("role", "button");
    this._avatarWrap.setAttribute("tabindex", "0");
    this._avatarWrap.setAttribute("aria-label", "Mais informações da pessoa");
    this._avatarWrap.addEventListener("click", (event) => {
      event.stopPropagation();
      this._openMoreInfo(this._config && this._config.entity);
    });
    this._avatarWrap.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        this._openMoreInfo(this._config && this._config.entity);
      }
    });

    this._details = document.createElement("div");
    this._details.className = "details";
    this._headline = document.createElement("div");
    this._headline.className = "headline";
    this._personSecondary = this._makeSecondary();
    this._personInfo = document.createElement("div");
    this._personInfo.className = "person-info";
    this._personInfo.append(this._headline, this._personSecondary);

    this._rows = document.createElement("div");
    this._rows.className = "rows";
    this._batteryRow = this._makeRow();
    this._locationRow = this._makeRow();
    this._workRow = this._makeRow();

    this._rows.append(
      this._locationRow.element,
      this._batteryRow.element,
      this._workRow.element
    );
    this._bindEntityAction(this._batteryRow.element, () => this._config && this._config.battery_entity, "Mais informações da bateria");
    this._bindEntityAction(this._locationRow.element, () => this._config && this._config.entity, "Mais informações da localização");
    this._bindEntityAction(this._workRow.element, () => this._config && this._config.work_eta_entity, "Mais informações do percurso");
    this._details.append(this._personInfo, this._rows);
    this._panel.append(this._avatarWrap, this._details);

    this._mapWrap = document.createElement("div");
    this._mapWrap.className = "map-wrap";
    this._layout.append(this._panel, this._mapWrap);
    this._haCard.append(this._layout);
    this._root.append(style, this._haCard);

    if (typeof ResizeObserver !== "undefined") {
      this._mapResizeObserver = new ResizeObserver(() => this._fitMapCard());
      this._mapResizeObserver.observe(this._mapWrap);
    }
  }

  _makeSecondary() {
    const secondary = document.createElement("div");
    secondary.className = "secondary-info";
    secondary.hidden = true;
    return secondary;
  }

  _bindEntityAction(element, getEntityId, label) {
    element.setAttribute("role", "button");
    element.setAttribute("tabindex", "0");
    element.setAttribute("aria-label", label);
    element.style.cursor = "pointer";
    element.addEventListener("click", (event) => {
      event.stopPropagation();
      this._openMoreInfo(getEntityId());
    });
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        this._openMoreInfo(getEntityId());
      }
    });
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }));
  }

  _makeRow() {
    const element = document.createElement("div");
    element.className = "data-row";

    const icon = document.createElement("ha-icon");
    icon.className = "data-icon";

    const content = document.createElement("div");
    content.className = "data-content";

    const main = document.createElement("div");
    main.className = "data-main";

    const label = document.createElement("span");
    label.className = "data-label";

    const value = document.createElement("span");
    value.className = "data-value";

    const secondary = this._makeSecondary();
    main.append(label, value);
    content.append(main, secondary);
    element.append(icon, content);

    return { element, icon, label, value, secondary };
  }

  _setSecondary(secondaryElement, stateObj, mode) {
    secondaryElement.replaceChildren();
    secondaryElement.hidden = true;

    const normalized = String(mode || "none").toLowerCase().replace(/-/g, "_");
    if (!stateObj || normalized === "none" || !normalized) return;

    if (normalized === "last_updated" || normalized === "last_changed") {
      const timestamp = stateObj[normalized];
      if (!timestamp) return;
      const relativeTime = document.createElement("ha-relative-time");
      relativeTime.datetime = timestamp;
      relativeTime.format = "long";
      secondaryElement.append(relativeTime);
      secondaryElement.hidden = false;
      return;
    }

    if (normalized === "entity_id") {
      secondaryElement.textContent = stateObj.entity_id || "";
      secondaryElement.hidden = !secondaryElement.textContent;
      return;
    }

    const attributeValue = stateObj.attributes && stateObj.attributes[mode];
    if (attributeValue !== undefined && attributeValue !== null) {
      secondaryElement.textContent = String(attributeValue);
      secondaryElement.hidden = false;
    }
  }

  _state(entityId) {
    if (!entityId || !this._hass || !this._hass.states) return null;
    return this._hass.states[entityId] || null;
  }

  _isUnavailable(stateObj) {
    return !stateObj || stateObj.state === "unknown" || stateObj.state === "unavailable";
  }

  _formatSensor(entityId, fallbackUnit) {
    const stateObj = this._state(entityId);
    if (this._isUnavailable(stateObj)) return "—";

    const value = String(stateObj.state).trim();
    if (/\s?(min|mins|minute|minutes)\s*$/i.test(value)) return value;

    const unit = stateObj.attributes && stateObj.attributes.unit_of_measurement;
    if (unit === "%" || value.endsWith("%")) return value.endsWith("%") ? value : value + "%";

    if (unit) {
      const normalized = String(unit).toLowerCase();
      if (["min", "mins", "minute", "minutes"].includes(normalized)) return value + " min";
      return value + " " + unit;
    }

    return fallbackUnit ? value + fallbackUnit : value;
  }

  _formatWorkEta(entityId) {
    const stateObj = this._state(entityId);
    if (this._isUnavailable(stateObj)) return "—";

    const raw = String(stateObj.state).trim();
    const decimals = Math.min(3, Math.max(0, Number(this._config.work_eta_decimals) || 0));
    const match = raw.match(/^(-?\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return this._formatSensor(entityId, " min");

    const numeric = Number(match[1].replace(",", "."));
    if (!Number.isFinite(numeric)) return this._formatSensor(entityId, " min");

    const formatted = numeric.toLocaleString(
      (this._hass && this._hass.locale && this._hass.locale.language) || "pt-PT",
      { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
    );
    const unit = (stateObj.attributes && stateObj.attributes.unit_of_measurement) || match[2] || "min";
    const suffix = String(unit).trim();
    return formatted + (suffix ? " " + suffix : "");
  }

  _isCharging() {
    const chargingEntity = this._config.battery_charging_entity;
    if (chargingEntity) {
      const chargingState = this._state(chargingEntity);
      if (chargingState) {
        const value = String(chargingState.state).toLowerCase();
        if (["on", "true", "charging", "yes", "plugged_in"].includes(value)) return true;
        if (["off", "false", "not_charging", "no", "discharging"].includes(value)) return false;
      }
    }

    const battery = this._state(this._config.battery_entity);
    return !!(battery && battery.attributes && battery.attributes.battery_charging === true);
  }

  _batteryColor() {
    const battery = this._state(this._config.battery_entity);
    if (this._isUnavailable(battery)) return "var(--secondary-text-color)";
    const amount = Number.parseFloat(battery.state);
    if (!Number.isFinite(amount)) return "var(--secondary-text-color)";
    if (amount < 20) return "var(--error-color, #db4437)";
    if (amount < 50) return "var(--warning-color, #f4b400)";
    return "var(--success-color, #0f9d58)";
  }

  _batteryIcon() {
    if (this._config.battery_icon) return this._config.battery_icon;
    if (this._isCharging()) return "mdi:battery-charging";

    const battery = this._state(this._config.battery_entity);
    if (this._isUnavailable(battery)) return "mdi:battery-unknown";

    const amount = Number.parseFloat(battery.state);
    if (!Number.isFinite(amount)) return "mdi:battery";
    if (amount >= 95) return "mdi:battery";
    if (amount >= 85) return "mdi:battery-90";
    if (amount >= 75) return "mdi:battery-80";
    if (amount >= 65) return "mdi:battery-70";
    if (amount >= 55) return "mdi:battery-60";
    if (amount >= 45) return "mdi:battery-50";
    if (amount >= 35) return "mdi:battery-40";
    if (amount >= 25) return "mdi:battery-30";
    if (amount >= 15) return "mdi:battery-20";
    return "mdi:battery-10";
  }

  _personLocation(person) {
    if (this._isUnavailable(person)) return "—";

    const state = String(person.state);
    if (state === "not_home") return "Ausente";

    if (state === "home") {
      const homeZone = this._state("zone.home");
      return (homeZone && homeZone.attributes && homeZone.attributes.friendly_name) || "Casa";
    }

    const normalized = state.toLowerCase().replace(/\s+/g, "_");
    const directZone = this._state("zone." + normalized);
    if (directZone && directZone.attributes && directZone.attributes.friendly_name) {
      return directZone.attributes.friendly_name;
    }

    if (this._hass && this._hass.states) {
      const matchingZone = Object.values(this._hass.states).find((stateObj) => {
        if (!stateObj.entity_id || !stateObj.entity_id.startsWith("zone.")) return false;
        const friendlyName = stateObj.attributes && stateObj.attributes.friendly_name;
        return String(friendlyName || "").toLowerCase() === state.toLowerCase();
      });
      if (matchingZone && matchingZone.attributes.friendly_name) {
        return matchingZone.attributes.friendly_name;
      }
    }

    return state.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  _resolveImage(url) {
    if (!url) return "";
    if (this._hass && typeof this._hass.hassUrl === "function") return this._hass.hassUrl(url);
    return url;
  }

  _render() {
    if (!this._config) return;

    const cardHeight = Math.min(400, Math.max(140, Number(this._config.card_height) || DEFAULTS.card_height));
    this._layout.style.setProperty("--personmap-height", cardHeight + "px");
    const detailsGap = Math.min(40, Math.max(0, Number(this._config.details_gap ?? DEFAULTS.details_gap)));
    this._layout.style.setProperty("--personmap-details-gap", detailsGap + "px");
    this._headline.style.fontSize = this._fontSize("name_font_size", 14) + "px";
    this._batteryRow.element.style.fontSize = this._fontSize("battery_font_size", 12) + "px";
    this._locationRow.element.style.fontSize = this._fontSize("location_font_size", 12) + "px";
    this._workRow.element.style.fontSize = this._fontSize("work_font_size", 12) + "px";
    const secondarySize = this._fontSize("secondary_font_size", 10) + "px";
    [this._personSecondary, this._batteryRow.secondary, this._workRow.secondary].forEach((el) => { el.style.fontSize = secondarySize; });

    this._avatarWrap.hidden = !this._config.show_avatar;
    this._avatarWrap.style.display = this._config.show_avatar ? "flex" : "none";
    this._batteryRow.element.hidden = !this._config.show_battery || !this._config.battery_entity;
    this._locationRow.element.hidden = this._config.show_location === false;
    this._workRow.element.hidden = !this._config.show_work_eta || !this._config.work_eta_entity;
    this._mapWrap.hidden = !this._config.show_map;

    this._batteryRow.icon.icon = this._config.battery_icon || this._batteryIcon();
    this._locationRow.icon.icon = this._config.location_icon || "mdi:map-marker";
    this._workRow.icon.icon = this._config.work_icon || "mdi:routes-clock";

    this._updateValues();

    if (this._config.show_map) this._ensureMap();
    else this._clearMapObservers();
  }

  _fontSize(key, fallback) {
    const value = Number(this._config && this._config[key]);
    return Math.min(24, Math.max(8, Number.isFinite(value) && value > 0 ? value : fallback));
  }

  _updateValues() {
    if (!this._config || !this._headline) return;

    const person = this._state(this._config.entity);
    const personName = this._config.name
      || (person && person.attributes && person.attributes.friendly_name)
      || this._config.entity;

    this._headline.textContent = personName;
    this._setSecondary(this._personSecondary, person, this._config.person_secondary_info);

    const picture = person && person.attributes ? person.attributes.entity_picture : "";
    const imageUrl = this._resolveImage(picture);
    const showAvatar = this._config.show_avatar !== false;
    this._avatarWrap.hidden = !showAvatar;
    this._avatarWrap.style.display = showAvatar ? "flex" : "none";
    if (showAvatar && imageUrl) {
      if (this._avatar.src !== imageUrl) this._avatar.src = imageUrl;
      this._avatar.hidden = false;
      this._avatarFallback.hidden = true;
    } else {
      this._avatar.removeAttribute("src");
      this._avatar.hidden = true;
      this._avatarFallback.hidden = false;
    }

    const isHome = person && person.state === "home";
    const isAway = person && person.state === "not_home";
    this._avatarWrap.style.borderColor = isHome
      ? "var(--success-color, var(--primary-color))"
      : (isAway ? "var(--secondary-text-color)" : "var(--primary-color)");

    const battery = this._state(this._config.battery_entity);
    this._batteryRow.icon.icon = this._config.battery_icon || this._batteryIcon();
    this._batteryRow.label.textContent = this._formatSensor(this._config.battery_entity, "%");
    this._batteryRow.value.textContent = "";
    this._batteryRow.icon.style.color = this._batteryColor();
    this._setSecondary(this._batteryRow.secondary, battery, this._config.battery_secondary_info);

    this._locationRow.icon.icon = this._config.location_icon || "mdi:map-marker";
    this._locationRow.label.textContent = "";
    this._locationRow.value.textContent = this._personLocation(person);
    this._locationRow.secondary.hidden = true;

    const work = this._state(this._config.work_eta_entity);
    this._workRow.icon.icon = this._config.work_icon || "mdi:routes-clock";
    this._workRow.label.textContent = String(this._config.work_label || "Trabalho").trim();
    this._workRow.value.textContent = this._formatWorkEta(this._config.work_eta_entity);
    this._setSecondary(this._workRow.secondary, work, this._config.work_secondary_info);

    this._batteryRow.element.hidden = !this._config.show_battery || !this._config.battery_entity;
    this._locationRow.element.hidden = this._config.show_location === false;
    this._workRow.element.hidden = !this._config.show_work_eta || !this._config.work_eta_entity;
    this._mapWrap.hidden = !this._config.show_map;
  }

  _ensureStyle(root, styleId, cssText) {
    if (!root) return;

    let style = root.querySelector("style[data-personmap-style='" + styleId + "']");
    if (!cssText) {
      if (style) style.remove();
      return;
    }

    if (!style) {
      style = document.createElement("style");
      style.setAttribute("data-personmap-style", styleId);
      root.append(style);
    }
    if (style.textContent !== cssText) style.textContent = cssText;
  }

  _applyMapPresentation() {
    if (!this._mapCard || !this._mapCard.shadowRoot) return;

    const cardRoot = this._mapCard.shadowRoot;
    const controlsHidden = this._config.show_map_controls !== true;

    this._ensureStyle(cardRoot, "native-map-layout", [
      ":host{display:block!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important}",
      "ha-card{display:flex!important;flex-direction:column!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;padding:0!important;overflow:hidden!important}",
      "#root{position:relative!important;display:block!important;flex:1 1 auto!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;padding-bottom:0!important;overflow:hidden!important}",
      "ha-map{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;min-height:0!important}",
    ].join("\n") + (controlsHidden ? "\n#buttons{display:none!important;visibility:hidden!important;pointer-events:none!important}" : ""));

    const mapElement = cardRoot.querySelector("ha-map");
    if (mapElement && mapElement.shadowRoot) {
      this._ensureStyle(mapElement.shadowRoot, "map-engine-controls", controlsHidden ? MAP_ENGINE_STYLES : "");
    }
  }

  _clearMapObservers() {
    if (this._mapMutationObserver) {
      this._mapMutationObserver.disconnect();
      this._mapMutationObserver = null;
    }
  }

  async _ensureMap() {
    if (!this._config || !this._config.show_map || !this._config.entity || this._mapLoading) return;

    const signature = [
      this._config.entity,
      this._config.map_zoom || 14,
      this._config.map_style || "default",
      this._config.auto_fit !== false,
    ].join("|");

    if (this._mapCard && signature === this._mapSignature) {
      this._mapCard.hass = this._hass;
      this._applyMapPresentation();
      return;
    }

    this._mapLoading = true;
    this._clearMapObservers();

    try {
      if (typeof window.loadCardHelpers !== "function") {
        this._mapWrap.replaceChildren(this._createMapPlaceholder("Map helpers are not available"));
        return;
      }

      const helpers = await window.loadCardHelpers();
      const mapConfig = {
        type: "map",
        entities: [this._config.entity],
        default_zoom: Number(this._config.map_zoom) || 14,
        aspect_ratio: "1:1",
        map_style: this._config.map_style || "default",
        auto_fit: this._config.auto_fit !== false,
        scale_ruler: false,
        cluster: false,
        show_zone_radius: false,
      };

      const mapCard = helpers.createCardElement(mapConfig);
      mapCard.hass = this._hass;
      mapCard.style.display = "block";
      mapCard.style.width = "100%";
      mapCard.style.height = "100%";
      mapCard.style.minHeight = "0";
      mapCard.style.maxHeight = "100%";

      this._mapCard = mapCard;
      this._mapSignature = signature;
      this._mapWrap.replaceChildren(mapCard);

      if (mapCard.updateComplete && typeof mapCard.updateComplete.then === "function") {
        await mapCard.updateComplete;
      }

      this._applyMapPresentation();

      if (mapCard.shadowRoot && typeof MutationObserver !== "undefined") {
        this._mapMutationObserver = new MutationObserver(() => this._applyMapPresentation());
        this._mapMutationObserver.observe(mapCard.shadowRoot, { childList: true, subtree: true });
      }
    } catch (error) {
      console.error("HA PersonMap: unable to create native map card", error);
      this._mapWrap.replaceChildren(this._createMapPlaceholder("Unable to load map"));
    } finally {
      this._mapLoading = false;
    }
  }

  _fitMapCard() {
    if (!this._mapCard) return;
    this._mapCard.style.width = "100%";
    this._mapCard.style.height = "100%";
    this._mapCard.style.minHeight = "0";
    this._applyMapPresentation();
  }

  _createMapPlaceholder(message) {
    const placeholder = document.createElement("div");
    placeholder.className = "map-placeholder";
    placeholder.textContent = message;
    return placeholder;
  }

  _handleTap() {
    if (!this._config || this._config.tap_action === "none") return;
    if (this._config.tap_action === "more-info") {
      this._openMoreInfo(this._config.entity);
    }
  }
}

class HaPersonmapEditor extends HTMLElement {
  constructor() {
    super();
    this._config = Object.assign({}, DEFAULTS);
    this._hass = null;
    this._form = null;
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
  }

  setConfig(config) {
    this._config = Object.assign({}, DEFAULTS, config || {});
    this._render();
  }

  connectedCallback() {
    this._render();
  }

  _render() {
    if (!this._config) return;

    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (event) => {
        const next = Object.assign({}, this._config, event.detail.value);
        this._config = next;
        this.dispatchEvent(new CustomEvent("config-changed", {
          detail: { config: next },
          bubbles: true,
          composed: true,
        }));
      });
      this.append(this._form);
    }

    const secondaryOptions = [
      { label: "Nenhuma", value: "none" },
      { label: "Última atualização", value: "last-updated" },
      { label: "Última alteração", value: "last-changed" },
      { label: "ID da entidade", value: "entity-id" },
    ];

    const labels = {
      entity: "Entidade da pessoa",
      name: "Nome apresentado",
      person_secondary_info: "Informação secundária da pessoa",
      show_avatar: "Mostrar fotografia",
      battery_entity: "Entidade da bateria",
      battery_icon: "Ícone da bateria",
      battery_secondary_info: "Informação secundária da bateria",
      show_battery: "Mostrar bateria",
      show_location: "Mostrar localização / área atual",
      location_icon: "Ícone da localização",
      work_label: "Nome apresentado do destino",
      work_eta_entity: "Entidade do tempo de percurso",
      work_eta_decimals: "Casas decimais do tempo de percurso",
      work_secondary_info: "Informação secundária do percurso",
      show_work_eta: "Mostrar local de trabalho e tempo",
      work_icon: "Ícone do percurso",
      card_height: "Altura do cartão (px)",
      details_gap: "Espaçamento entre nome e bateria (px)",
      name_font_size: "Tamanho da letra do nome (px)",
      battery_font_size: "Tamanho da letra da bateria (px)",
      location_font_size: "Tamanho da letra da área (px)",
      work_font_size: "Tamanho da letra do destino e percurso (px)",
      secondary_font_size: "Tamanho da informação secundária (px)",
      show_map: "Mostrar mapa nativo do Home Assistant",
      show_map_controls: "Mostrar controlos do mapa (zoom e foco)",
      map_zoom: "Zoom inicial do mapa",
      map_style: "Estilo do mapa",
      auto_fit: "Seguir automaticamente a localização da pessoa",
      tap_action: "Ação ao tocar na área da pessoa",
    };

    this._form.hass = this._hass;
    this._form.data = Object.assign({}, DEFAULTS, this._config);
    this._form.schema = [
      { name: "entity", required: true, selector: { entity: { domain: "person" } } },
      { name: "name", selector: { text: {} } },
      { name: "person_secondary_info", selector: { select: { mode: "dropdown", options: secondaryOptions } } },
      { name: "show_avatar", selector: { boolean: {} } },
      { name: "battery_entity", selector: { entity: { domain: "sensor" } } },
      { name: "battery_icon", selector: { icon: {} } },
      { name: "battery_secondary_info", selector: { select: { mode: "dropdown", options: secondaryOptions } } },
      { name: "show_battery", selector: { boolean: {} } },
      { name: "show_location", selector: { boolean: {} } },
      { name: "location_icon", selector: { icon: {} } },
      { name: "work_label", selector: { text: {} } },
      { name: "work_eta_entity", selector: { entity: { domain: "sensor" } } },
      { name: "work_eta_decimals", selector: { number: { min: 0, max: 3, step: 1, mode: "box" } } },
      { name: "work_secondary_info", selector: { select: { mode: "dropdown", options: secondaryOptions } } },
      { name: "show_work_eta", selector: { boolean: {} } },
      { name: "work_icon", selector: { icon: {} } },
      { name: "card_height", selector: { number: { min: 140, max: 400, step: 10, mode: "slider" } } },
      { name: "details_gap", selector: { number: { min: 0, max: 40, step: 1, mode: "slider" } } },
      { name: "name_font_size", selector: { number: { min: 8, max: 24, step: 1, mode: "slider" } } },
      { name: "battery_font_size", selector: { number: { min: 8, max: 24, step: 1, mode: "slider" } } },
      { name: "location_font_size", selector: { number: { min: 8, max: 24, step: 1, mode: "slider" } } },
      { name: "work_font_size", selector: { number: { min: 8, max: 24, step: 1, mode: "slider" } } },
      { name: "secondary_font_size", selector: { number: { min: 8, max: 24, step: 1, mode: "slider" } } },
      { name: "show_map", selector: { boolean: {} } },
      { name: "show_map_controls", selector: { boolean: {} } },
      { name: "map_zoom", selector: { number: { min: 1, max: 19, step: 1, mode: "slider" } } },
      {
        name: "map_style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { label: "Predefinido", value: "default" },
              { label: "Colorido", value: "colorful" },
              { label: "Natural", value: "natural" },
              { label: "Suave", value: "muted" },
              { label: "Cinzento", value: "gray" },
              { label: "Toner", value: "toner" },
              { label: "Neon", value: "neon" },
            ],
          },
        },
      },
      { name: "auto_fit", selector: { boolean: {} } },
      {
        name: "tap_action",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { label: "Mais informações", value: "more-info" },
              { label: "Nenhuma", value: "none" },
            ],
          },
        },
      },
    ];
    this._form.computeLabel = (schema) => labels[schema.name] || schema.name;
  }
}

if (!customElements.get("ha-personmap")) {
  customElements.define("ha-personmap", HaPersonmapCard);
}

if (!customElements.get("ha-personmap-editor")) {
  customElements.define("ha-personmap-editor", HaPersonmapEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD_TYPE,
  name: "HA PersonMap",
  description: "Cartão de presença com avatar, bateria, área, percurso e mapa nativo.",
  preview: true,
});

console.info(
  "%c HA PERSONMAP %c v" + CARD_VERSION + " ",
  "color:#fff;background:#3b82f6;font-weight:700;padding:2px 6px;border-radius:3px 0 0 3px",
  "color:#3b82f6;background:rgba(59,130,246,.12);font-weight:700;padding:2px 6px;border-radius:0 3px 3px 0"
);
