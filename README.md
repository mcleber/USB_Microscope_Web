<a id="top"></a>

# USB Microscope Web

![Platform](https://img.shields.io/badge/platform-any%20%28web%20browser%29-lightgrey)
![Browsers](https://img.shields.io/badge/browsers-Chrome%20%7C%20Brave%20%7C%20Edge%20%7C%20Firefox-4285F4)
![Tested on](https://img.shields.io/badge/tested%20on-Chrome%20%2B%20Brave%20%2F%20Linux-FCC624?logo=linux&logoColor=black)
![Language](https://img.shields.io/badge/language-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)
![UI](https://img.shields.io/badge/UI-English%20%7C%20Portugu%C3%AAs-blueviolet)
![License](https://img.shields.io/badge/license-GPL%20v3-blue)

Browser application for basic USB microscopes: live camera view, photos, video recording, spatial calibration and on-image measurement (distance, path, angle, circle, rectangle, polygon area and object count), with a results table, statistics and export to PNG and CSV. Interface and built-in help in English and Portuguese.

Everything runs locally in the browser, with no installation, no server and no external libraries; no image leaves the computer.

![USB Microscope Web — measurements on a synthetic sample image](images/screenshot.png)

*Screenshot with a synthetic sample image (generated for this README), calibrated at 0.85 µm per pixel.*

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Where things are](#where-things-are)
- [Repository structure](#repository-structure)
- [Documentation](#documentation)
- [License](#license)

## Features

- **Camera**: device and resolution selection, frozen photo, WebM video recording with or without measurements.
- **Images**: opens PNG, JPEG, BMP, GIF, WebP and **TIFF** (TIFF reader written for this project, since browsers do not display TIFF).
- **Calibration**: µm-per-pixel factor from a ruler or calibration slide, saved as named profiles (one per zoom setting), with notes, field of view, JSON backup and on-screen magnification estimate.
- **Measurement tools**: distance, path, angle, three-point circle, rectangle, polygon and count; editable points, labels, undo.
- **Results**: table with per-type statistics (n, mean, standard deviation, min, max); export of the image with measurements, scale bar and stamp (PNG), clean image (PNG) and table (CSV).
- **Interface**: three-panel layout, English/Portuguese switch, light and dark themes, keyboard shortcuts window and built-in help with search.

## Requirements

- Any operating system with a modern web browser (Chrome, Brave, Edge or Firefox). Tested in Google Chrome and Brave on Linux; Firefox offers the same features but was not tested, and Safari needs version 18 or newer.
- A USB microscope of the UVC type (*USB Video Class*, the standard USB camera class recognised by Linux without extra drivers).

## Quick start

1. Plug in the microscope.
2. Open `index.html` in the browser (right-click → **Open With** → browser).
3. Click **Start camera**, allow access, calibrate, measure and export.

The full step-by-step guide is in the built-in help (**Help** button or **F1**).

## Where things are

| What | Where |
|---|---|
| Page structure and icons | `index.html` |
| Appearance and themes | `css/estilo.css` |
| Application logic (camera, measurements, calibration, export, video) | `js/app.js` |
| Interface texts in Portuguese and English | `js/i18n.js` |
| TIFF reader | `js/tiff.js` |
| Help window (tabs, index, search) | `js/ajuda.js` |
| Help content in Portuguese and English (HTML) | `js/ajuda_conteudo.js` |

Code comments are in Portuguese and English at the main points; function and variable names are in Portuguese.

## Repository structure

<details>
<summary>Click to expand</summary>

```text
USB_Microscope_Web/
├── index.html              # User interface and SVG icons
├── css/
│   └── estilo.css          # Styles, light and dark themes
├── js/
│   ├── app.js              # Main logic
│   ├── i18n.js             # PT/EN interface texts
│   ├── tiff.js             # TIFF reader
│   ├── ajuda.js            # Help window
│   └── ajuda_conteudo.js   # Help content (PT/EN)
├── images/
│   └── screenshot.png      # README screenshot
├── README.md
├── LICENSE                 # GNU GPL v3
├── .editorconfig           # Editor formatting rules
├── .gitattributes          # Line endings and binary files in Git
└── .gitignore              # Files ignored by Git
```

</details>

## Documentation

All documentation is inside the app, in the **Help** window (top bar or **F1**), in the selected language:

| Help tab | Content |
|---|---|
| Tutorial | Step by step: open the app, start the camera, calibrate, measure, save image and table, record video |
| Reference | Interface, every feature, formulas, CSV columns, shortcuts, storage, architecture and troubleshooting |
| Version history | Changes in each version |

The **Shortcuts** button in the top bar lists all keyboard and mouse shortcuts.

## License

Distributed under the [GNU GPL v3](LICENSE). All code was written for this project; there are no third-party libraries.

[↑ Back to top](#top)
