/* HA PersonMap - Home Assistant Lovelace card */
const CARD_TYPE = "ha-personmap";
const CARD_VERSION = "0.3.1";

const DEFAULTS = {
  show_avatar: true,
  show_battery: true,
  show_location: true,
  show_work_eta: true,
  show_home_eta: false,
  show_map: true,
  show_map_controls: false,
  name: "",
  work_label: "Trabalho",
  battery_entity: "",
  battery_charging_entity: "",
  work_eta_entity: "",
  home_eta_entity: "",
  location_icon: "mdi:map-marker",
  work_icon: "mdi:car",
  home_icon: "mdi:home-import-outline",
  home_label: "Home",
  away_label: "Fora de casa",
  card_height: 190,
  map_zoom: 14,
  map_style: "default",
  auto_fit: true,
  tap_action: "more-info",
};

const CARD_STYLES = [
  ":host{display:block;min-width:0;color:var(--primary-text-color)}",
  "ha-card{overflow:hidden;border-radius:var(--ha-card-border-radius,16px);background:var(--ha-card-background,var(--card-background-color));}",
  ".person-card{display:flex;align-items:stretch;width:100%;height:var(--personmap-height,190px);min-height:140px;box-sizing:border-box;overflow:hidden}",
  ".person-panel{display:flex;flex:1 1 62%;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:9px;min-width:0;height:100%;box-sizing:border-box;padding:12px 12px;cursor:pointer;overflow:hidden}",
  ".avatar-wrap{width:44px;height:44px;flex:0 0 44px;align-self:center;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;border:2px solid var(--primary-color);box-sizing:border-box;background:var(--secondary-background-color)}",
  ".avatar{width:100%;height:100%;object-fit:cover;display:block}",
  ".avatar-fallback{--mdc-icon-size:28px;color:var(--secondary-text-color)}",
  ".details{display:flex;flex:0 0 auto;flex-direction:column;justify-content:flex-start;gap:9px;width:100%;min-width:0;padding-top:0;box-sizing:border-box}",
  ".headline{font-size:15px;line-height:1.2;font-weight:700;color:var(--primary-text-color);white-space:normal;overflow-wrap:anywhere}",
  ".rows{display:flex;flex-direction:column;gap:8px;min-width:0}",
  ".data-row{display:flex;align-items:flex-start;gap:6px;min-width:0;font-size:13px;line-height:1.25;color:var(--secondary-text-color)}",
  ".data-row[hidden]{display:none}",
  ".data-icon{--mdc-icon-size:16px;flex:0 0 16px;color:var(--success-color,var(--primary-color));margin-top:0}",
  ".data-value{display:block;min-width:0;white-space:normal;overflow-wrap:anywhere;word-break:normal}",
  ".map-wrap{position:relative;flex:0 0 38%;min-width:110px;width:38%;height:100%;min-height:0;align-self:stretch;overflow:hidden;border-left:1px solid var(--divider-color);box-sizing:border-box;background:var(--secondary-background-color)}",
  ".map-wrap[hidden]{display:none}",
  ".map-wrap> *{display:block;width:100%;height:100%;min-height:0;max-height:100%;--ha-card-border-radius:0;--ha-card-box-shadow:none;--ha-card-border-width:0}",
  ".map-placeholder{height:100%;min-height:0;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;text-align:center;color:var(--secondary-text-color);background:var(--secondary-background-color)}",
  "@media(max-width:480px){.person-panel{flex-basis:60%;gap:8px;padding:10px 9px}.map-wrap{flex-basis:40%;width:40%;min-width:100px}.avatar-wrap{width:40px;height:40px;flex-basis:40px}.avatar-fallback{--mdc-icon-size:25px}.details{gap:7px}.rows{gap:7px}.headline{font-size:14px}.data-row{font-size:12px;gap:5px}.data-icon{--mdc-icon-size:15px;flex-basis:15px}}",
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
      this._mapCard.hass = hass;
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
      if (event.key === "Enter" || event.key === " ") {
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
    this._avatarWrap.addEventListener("click", (event) => event.stopPropagation());

    this._details = document.createElement("div");
    this._details.className = "details";
    this._headline = document.createElement("div");
    this._headline.className = "headline";
    this._rows = document.createElement("div");
    this._rows.className = "rows";

    this._batteryRow = this._makeRow();
    this._locationRow = this._makeRow();
    this._homeRow = this._makeRow();
    this._workRow = this._makeRow();

    this._rows.append(
      this._batteryRow.element,
      this._locationRow.element,
      this._homeRow.element,
      this._workRow.element
    );
    this._details.append(this._headline, this._rows);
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

  _makeRow() {
    const element = document.createElement("div");
    element.className = "data-row";
    const icon = document.createElement("ha-icon");
    icon.className = "data-icon";
    const value = document.createElement("span");
    value.className = "data-value";
    element.append(icon, value);
    return { element: element, icon: icon, value: value };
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
    if (state === "home") {
      const homeZone = this._state("zone.home");
      return (homeZone && homeZone.attributes && homeZone.attributes.friendly_name)
        || this._config.home_label
        || "Home";
    }

    if (state === "not_home") return this._config.away_label || "Fora de casa";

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

    this._avatarWrap.hidden = !this._config.show_avatar;
    this._batteryRow.element.hidden = !this._config.show_battery || !this._config.battery_entity;
    this._locationRow.element.hidden = this._config.show_location === false;
    this._homeRow.element.hidden = !this._config.show_home_eta || !this._config.home_eta_entity;
    this._workRow.element.hidden = !this._config.show_work_eta || !this._config.work_eta_entity;
    this._mapWrap.hidden = !this._config.show_map;

    this._locationRow.icon.icon = this._config.location_icon || "mdi:map-marker";
    this._homeRow.icon.icon = this._config.home_icon || "mdi:home-import-outline";
    this._workRow.icon.icon = this._config.work_icon || "mdi:car";

    this._updateValues();

    if (this._config.show_map) this._ensureMap();
    else this._clearMapObservers();
  }

  _updateValues() {
    if (!this._config || !this._headline) return;

    const person = this._state(this._config.entity);
    const personName = this._config.name
      || (person && person.attributes && person.attributes.friendly_name)
      || this._config.entity;

    this._headline.textContent = personName;

    const picture = person && person.attributes ? person.attributes.entity_picture : "";
    const imageUrl = this._resolveImage(picture);
    if (this._config.show_avatar && imageUrl) {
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

    this._batteryRow.icon.icon = this._batteryIcon();
    this._locationRow.icon.icon = this._config.location_icon || "mdi:map-marker";
    this._homeRow.icon.icon = this._config.home_icon || "mdi:home-import-outline";
    this._workRow.icon.icon = this._config.work_icon || "mdi:car";

    this._batteryRow.value.textContent = this._formatSensor(this._config.battery_entity, "%");
    this._locationRow.value.textContent = this._personLocation(person);
    this._homeRow.value.textContent = this._formatSensor(this._config.home_eta_entity, " min");

    const workTime = this._formatSensor(this._config.work_eta_entity, " min");
    const workLabel = String(this._config.work_label || "Trabalho").trim();
    this._workRow.value.textContent = workLabel
      ? workLabel + (workTime && workTime !== "—" ? " · " + workTime : "")
      : workTime;

    this._batteryRow.element.hidden = !this._config.show_battery || !this._config.battery_entity;
    this._locationRow.element.hidden = this._config.show_location === false;
    this._homeRow.element.hidden = !this._config.show_home_eta || !this._config.home_eta_entity;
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
      const engineCss = controlsHidden
        ? MAP_ENGINE_STYLES
        : "";
      this._ensureStyle(mapElement.shadowRoot, "map-engine-controls", engineCss);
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
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        detail: { entityId: this._config.entity },
        bubbles: true,
        composed: true,
      }));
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

    const labels = {
      entity: "Pessoa",
      name: "Nome apresentado",
      show_avatar: "Mostrar fotografia",
      battery_entity: "Sensor de bateria",
      battery_charging_entity: "Sensor de carregamento (opcional)",
      battery_icon: "Ícone personalizado da bateria (opcional)",
      show_battery: "Mostrar bateria",
      show_location: "Mostrar localização / nome da área",
      location_icon: "Ícone da localização",
      work_label: "Nome do local de trabalho",
      work_eta_entity: "Sensor Waze / tempo até ao trabalho",
      show_work_eta: "Mostrar local de trabalho e tempo",
      work_icon: "Ícone do trabalho",
      home_eta_entity: "Sensor opcional de tempo até casa",
      show_home_eta: "Mostrar tempo até casa adicional",
      home_icon: "Ícone do tempo até casa",
      card_height: "Altura do cartão (px)",
      show_map: "Mostrar mapa nativo do Home Assistant",
      show_map_controls: "Mostrar controlos do mapa (zoom e foco)",
      map_zoom: "Zoom inicial do mapa",
      map_style: "Estilo do mapa",
      auto_fit: "Seguir automaticamente a localização da pessoa",
      home_label: "Nome da zona de casa",
      away_label: "Texto quando está fora de uma zona",
      tap_action: "Ação ao tocar na área da pessoa",
    };

    this._form.hass = this._hass;
    this._form.data = Object.assign({}, DEFAULTS, this._config);
    this._form.schema = [
      { name: "entity", required: true, selector: { entity: { domain: "person" } } },
      { name: "name", selector: { text: {} } },
      { name: "show_avatar", selector: { boolean: {} } },
      { name: "battery_entity", selector: { entity: { domain: "sensor" } } },
      { name: "battery_charging_entity", selector: { entity: { domain: "sensor" } } },
      { name: "battery_icon", selector: { icon: {} } },
      { name: "show_battery", selector: { boolean: {} } },
      { name: "show_location", selector: { boolean: {} } },
      { name: "location_icon", selector: { icon: {} } },
      { name: "work_label", selector: { text: {} } },
      { name: "work_eta_entity", selector: { entity: { domain: "sensor" } } },
      { name: "show_work_eta", selector: { boolean: {} } },
      { name: "work_icon", selector: { icon: {} } },
      { name: "home_eta_entity", selector: { entity: { domain: "sensor" } } },
      { name: "show_home_eta", selector: { boolean: {} } },
      { name: "home_icon", selector: { icon: {} } },
      { name: "card_height", selector: { number: { min: 140, max: 400, step: 10, mode: "slider" } } },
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
      { name: "home_label", selector: { text: {} } },
      { name: "away_label", selector: { text: {} } },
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
