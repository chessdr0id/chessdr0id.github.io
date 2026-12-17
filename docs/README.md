# chessdr0id wiki

Static wiki with hardware and community software references for harpia (moto g4 play), athene (moto g4 / g4 plus), osprey (moto g 2015), surnia (moto e LTE 2015), otus (moto e 3G 2015), merlin (moto g3 turbo, experimental 2.0), lux (moto x play), cedric (moto g5), potter (moto g5 plus), montana (moto g5s), and sanders (moto g5s plus).

## pages

- `index.html`: device catalog and overview.
- `devices/harpia.html`: moto g4 play specifications and support history.
- `devices/athene.html`: moto g4 / g4 plus specifications and development references.
- `devices/osprey.html`: moto g (2015) specifications and development references.
- `devices/surnia.html`: moto e LTE (2015) specifications and development references.
- `devices/otus.html`: moto e 3G (2015) specifications and development references.
- `devices/merlin.html`: moto g3 turbo specifications, experimental 2.0 notes, and development references.
- `devices/lux.html`: moto x play specifications and development references.
- `devices/cedric.html`: moto g5 specifications and development references.
- `devices/potter.html`: moto g5 plus specifications and development references.
- `devices/montana.html`: moto g5s specifications and development references.
- `devices/sanders.html`: moto g5s plus specifications and development references.
- `build.html`: how to build chessdr0id packages with chessbu1ld.
- `install.html`: how to sideload chessdr0id packages on Android with chessburn, including recovery, fastboot, and troubleshooting.
- `manual.html`: chessburn manual for the desktop GUI and terminal TUI, including controls, catalog downloads, cache paths, safety, and packaging.
- `blog/index.html` + `blog/*.md` + `blog/posts.txt`: markdown posts with `Author`, `Name`, and `Date` front matter, listed one filename per line.
- `style.css` e `app.js`: layout responsivo e XML-driven device catalog.
- `downloads/device/devices.xml` e `devices_info.xml`: device list, metadata, and published file list.
- `downloads/device/<codename>/*.zip`: download packages.

Serve this folder over local HTTP (for example, `python -m http.server`) or publish it to a static host; the catalog fetches the XML files. Published packages live in `downloads/device/<codename>/`. Check official references before modifying device software.

All current 2.0 (Gambit) profiles target Android API 26–27 (Android 8.0–8.1); official and unofficial LineageOS 15.1 builds are accepted. 1.0 (Opening Move, API 24–25) is deprecated.

Product images and specifications are attributed to the references linked on each page. chessdr0id community project; not affiliated with Motorola or LineageOS.
