# chessdr0id wiki

Static wiki with hardware and community software references for harpia (moto g4 play), athene (moto g4 / g4 plus), and bangkk (moto g84 5g).

## pages

- `index.html`: device catalog and overview.
- `devices/harpia.html`: moto g4 play specifications and support history.
- `devices/athene.html`: moto g4 / g4 plus specifications and development references.
- `devices/bangkk.html`: moto g84 5g specifications and references.
- `style.css` e `app.js`: layout responsivo e XML-driven device catalog.
- `downloads/device/devices.xml` e `devices_info.xml`: device list, metadata, and published file list.
- `downloads/device/<codename>/*.zip`: download packages.

Serve this folder over local HTTP (for example, `python -m http.server`) or publish it to a static host; the catalog fetches the XML files. Published packages live in `downloads/device/<codename>/`. Check official references before modifying device software.

Product images and specifications are attributed to the references linked on each page. chessdr0id community project; not affiliated with Motorola or LineageOS.
