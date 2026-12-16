# chessdr0id wiki

Static wiki with hardware and community software references for harpia (moto g4 play), athene (moto g4 / g4 plus), osprey (moto g 2015), surnia (moto e LTE 2015), otus (moto e 3G 2015), merlin (moto g3 turbo), and lux (moto x play).

## pages

- `index.html`: device catalog and overview.
- `devices/harpia.html`: moto g4 play specifications and support history.
- `devices/athene.html`: moto g4 / g4 plus specifications and development references.
- `devices/osprey.html`: moto g (2015) specifications and development references.
- `devices/surnia.html`: moto e LTE (2015) specifications and development references.
- `devices/otus.html`: moto e 3G (2015) specifications and development references.
- `devices/merlin.html`: moto g3 turbo specifications and development references.
- `devices/lux.html`: moto x play specifications and development references.
- `build.html`: how to build chessdr0id packages with chessbu1ld.
- `blog/index.html` + `blog/*.md` + `blog/posts.txt`: markdown posts with `Author`, `Name`, and `Date` front matter, listed one filename per line.
- `style.css` e `app.js`: layout responsivo e XML-driven device catalog.
- `downloads/device/devices.xml` e `devices_info.xml`: device list, metadata, and published file list.
- `downloads/device/<codename>/*.zip`: download packages.

Serve this folder over local HTTP (for example, `python -m http.server`) or publish it to a static host; the catalog fetches the XML files. Published packages live in `downloads/device/<codename>/`. Check official references before modifying device software.

The otus profile is planned for 1.0 (Opening Move) only; 2.0 support is uncertain because LineageOS support stops at 14.1 on the older MSM8610 platform. The merlin and lux profiles target API 24–25 (LineageOS 14.1); LineageOS 17.1 is API 29 and outside the supported range.

Product images and specifications are attributed to the references linked on each page. chessdr0id community project; not affiliated with Motorola or LineageOS.
