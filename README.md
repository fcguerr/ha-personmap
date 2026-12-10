# HA PersonMap

A Home Assistant Lovelace card for displaying a person's profile, current area, selected sensor information and live map.

The left panel places the avatar at the top. Under it, the card displays the person's name, battery sensor, current area and a configurable travel-time sensor. The native Home Assistant map fills the full height of the right panel.

![HA PersonMap preview](https://raw.githubusercontent.com/fcguerr/ha-personmap/main/preview.svg)

## Features

- Select a `person.*` entity in the visual card editor.
- Automatically load the person's Home Assistant profile image.
- Display the person's current area name, or **Ausente** when outside a known zone.
- Select a battery entity and configure its display name and icon.
- Select a travel-time entity and configure its destination label, icon and decimal precision (0–3 places).
- Show secondary information for the person, battery and travel-time entities.
- Each entity row is clickable and opens that entity's Home Assistant **More info** dialog.
- Supports last updated, last changed and entity ID as secondary information.
- Display relative update times using Home Assistant's native relative-time component.
- Embed the built-in Home Assistant Map card for the selected person.
- Adjust the card height from the visual editor.
- Adjust the spacing between the person name/secondary information and the battery row (0–40 px).
- Adjust font sizes independently for the name, battery, current area, destination/travel time and secondary information (8–24 px).
- Hide map zoom and focus controls by default.

## Installation

1. Open HACS in Home Assistant.
2. Open the menu and choose **Custom repositories**.
3. Add `https://github.com/fcguerr/ha-personmap`.
4. Select the **Dashboard** category.
5. Install **HA PersonMap**.
6. Reload the dashboard if requested.

This repository contains a Lovelace custom card (HACS Dashboard plugin). It does not install a backend integration.

## Add the card

Add a manual card and select **HA PersonMap**, or use YAML:

```yaml
type: custom:ha-personmap
entity: person.example_person
person_secondary_info: last-updated
battery_entity: sensor.example_battery
battery_name: Battery
battery_icon: mdi:battery
battery_secondary_info: last-updated
work_label: Workplace
work_eta_entity: sensor.example_travel_time
work_icon: mdi:routes-clock
work_secondary_info: last-updated
card_height: 210
show_map: true
show_map_controls: false
map_zoom: 14
map_style: default
auto_fit: true
```

Replace the example entity IDs and labels with entities from your own Home Assistant instance.

## Visual editor

The card editor provides selectors for:

| Setting | Description |
| --- | --- |
| Person entity | Required person entity. Its profile image is loaded automatically. |
| Person name | Optional display-name override. |
| Person secondary information | Choose no secondary line, last updated, last changed or entity ID. |
| Battery entity | Optional battery sensor. |
| Battery name and icon | Configure the battery label and icon. The battery icon is selected automatically when no custom icon is set. |
| Battery secondary information | Configure the secondary line for the battery sensor. |
| Current area | Shows the Home Assistant zone name, or **Ausente** when the person is not in a known zone. |
| Travel-time entity | Optional sensor providing the journey time. |
| Destination name and icon | Set a custom destination label and icon. |
| Travel-time precision | Choose 0, 1, 2 or 3 decimal places without changing the source sensor. |
| Travel-time secondary information | Configure the secondary line for the travel-time sensor. |
| Card height | Adjustable height from 140 to 400 pixels. |
| Details spacing | Adjustable gap between the person information and the sensor rows (0–40 pixels; default 14). |
| Font sizes | Independent font-size controls for the name, battery, area, destination/travel time and secondary information (8–24 pixels). |
| Map controls | Hidden by default; can be enabled in the editor. |
| Map appearance | Zoom level, map style and automatic location following. |

## Configuration reference

| Option | Default | Description |
| --- | --- | --- |
| `entity` | Required | Person entity to display. |
| `name` | Empty | Optional person-name override. |
| `person_secondary_info` | `last-updated` | Secondary information for the person entity. |
| `show_avatar` | `true` | Show the profile image. |
| `battery_entity` | Empty | Battery sensor. |
| `battery_name` | `Bateria` | Battery row label. |
| `battery_icon` | Automatic | Optional battery icon override. |
| `battery_charging_entity` | Empty | Optional charging-state sensor. |
| `battery_secondary_info` | `last-updated` | Secondary information for the battery entity. |
| `show_battery` | `true` | Show the battery row when an entity is selected. |
| `show_location` | `true` | Show the current area or **Ausente**. |
| `location_icon` | `mdi:map-marker` | Current-area icon. |
| `work_label` | `Trabalho` | Configurable destination label. |
| `work_eta_entity` | Empty | Travel-time sensor. |
| `work_eta_decimals` | `0` | Number field in the visual editor; set 0–3 decimal places for the travel-time value. |
| `work_icon` | `mdi:routes-clock` | Travel-time icon. |
| `work_secondary_info` | `last-updated` | Secondary information for the travel-time entity. |
| `show_work_eta` | `true` | Show the destination and travel time when configured. |
| `show_map` | `true` | Show the native map. |
| `show_map_controls` | `false` | Show native map zoom and focus controls. |
| `card_height` | `190` | Card height in pixels (140–400). |
| `details_gap` | `14` | Gap in pixels between the person name/secondary information and the sensor rows (0–40). |
| `name_font_size` | `14` | Person name font size in pixels (8–24). |
| `battery_font_size` | `12` | Battery value font size in pixels (8–24). |
| `location_font_size` | `12` | Current-area font size in pixels (8–24). |
| `work_font_size` | `12` | Destination and travel-time font size in pixels (8–24). |
| `secondary_font_size` | `10` | Secondary information font size in pixels (8–24). |
| `map_zoom` | `14` | Initial map zoom level. |
| `map_style` | `default` | Native map style. |
| `auto_fit` | `true` | Keep the selected person's location in view. |
| `tap_action` | `more-info` | Action when tapping the person panel: `more-info` or `none`. |

### Secondary information values

Each entity's secondary-information selector supports:

- `none`
- `last-updated`
- `last-changed`
- `entity-id`

The card uses Home Assistant's native relative-time element for update and change timestamps.

## Notes

- The selected person must have location data for a marker to appear on the map.
- Named areas are taken from the person's current state and Home Assistant zone names.
- The map is the built-in Home Assistant Map card.
- The person avatar is replaced on the map by a simple location dot; the profile photo remains in the card.
- Map attribution is retained when map controls are hidden.
- The card does not create or modify sensors, trackers or automations.

## Development

The card source is `ha-personmap.js`.

Check JavaScript syntax with:

```bash
node --check ha-personmap.js
```

GitHub Actions runs JavaScript and HACS validation on pushes and pull requests.
