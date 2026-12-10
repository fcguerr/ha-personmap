# HA PersonMap

A Home Assistant Lovelace card that combines a person's profile image and presence details with a live map.

The left panel places the avatar at the top, with the person's name, battery, current area and workplace travel time directly underneath. The native Home Assistant map fills the full height of the right panel.

![HA PersonMap preview](https://raw.githubusercontent.com/fcguerr/ha-personmap/main/preview.svg)

## Features

- Select any `person.*` entity in the visual card editor.
- Automatically displays the person's Home Assistant profile image.
- Displays the friendly name of the current Home Assistant zone.
- Optional battery percentage and charging indicator.
- Optional workplace label and travel-time sensor.
- Optional additional travel-time sensor.
- Native Home Assistant map showing the selected person.
- Adjustable card height.
- Map zoom and focus controls hidden by default.
- Visual configuration for entities, labels, icons and map appearance.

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
battery_entity: sensor.example_battery
work_label: Work
work_eta_entity: sensor.example_travel_time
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
| Person | Required person entity. Its profile image is loaded automatically. |
| Name | Optional display-name override. |
| Battery | Optional battery percentage sensor. |
| Charging state | Optional sensor used to determine whether the device is charging. |
| Location | Displays the friendly name of the person's current zone. |
| Workplace name | Text displayed before the workplace travel-time value. |
| Workplace travel time | Sensor providing the journey time, for example from a route or navigation integration. |
| Home travel time | Optional additional journey-time sensor. |
| Card height | Adjustable height from 140 to 400 pixels. |
| Map controls | Hidden by default; can be enabled in the editor. |
| Map appearance | Zoom level, map style and automatic location following. |

## Configuration reference

| Option | Default | Description |
| --- | --- | --- |
| `entity` | Required | Person entity to display. |
| `name` | Empty | Optional name override. |
| `show_avatar` | `true` | Show the profile image. |
| `battery_entity` | Empty | Battery percentage sensor. |
| `battery_charging_entity` | Empty | Optional charging-state sensor. |
| `battery_icon` | Automatic | Optional custom battery icon. |
| `show_battery` | `true` | Show the battery row when a sensor is selected. |
| `show_location` | `true` | Show the person's current area or zone. |
| `location_icon` | `mdi:map-marker` | Location icon. |
| `work_label` | `Work` | Workplace label. |
| `work_eta_entity` | Empty | Workplace journey-time sensor. |
| `show_work_eta` | `true` | Show workplace and journey time when configured. |
| `work_icon` | `mdi:car` | Workplace icon. |
| `home_eta_entity` | Empty | Optional journey-time sensor to home. |
| `show_home_eta` | `false` | Show the optional home ETA row. |
| `home_icon` | `mdi:home-import-outline` | Home ETA icon. |
| `show_map` | `true` | Show the native map. |
| `show_map_controls` | `false` | Show map zoom and focus controls. |
| `card_height` | `190` | Card height in pixels (140–400). |
| `map_zoom` | `14` | Initial map zoom level. |
| `map_style` | `default` | Native map style. |
| `auto_fit` | `true` | Keep the selected person's location in view. |
| `home_label` | `Home` | Fallback label for the home zone. |
| `away_label` | `Fora de casa` | Label used when the person is outside a named zone. |
| `tap_action` | `more-info` | Action when tapping the person panel: `more-info` or `none`. |

## Notes

- The selected person must have location data for a marker to appear on the map.
- The map is the built-in Home Assistant Map card.
- Map attribution is retained when map controls are hidden.
- The card does not create or modify sensors, trackers or automations.

## Development

The card source is `ha-personmap.js`.

Check JavaScript syntax with:

```bash
node --check ha-personmap.js
```

GitHub Actions runs JavaScript and HACS validation on pushes and pull requests.
