![preview1](https://r2.fivemanage.com/WX5Hv6yMgODTgG2WF6rml/images/backgroundgithub.png)

# naufal-watermark

A lightweight **RedM** HUD watermark resource that displays your server logo and a live date/time clock in the top-right corner of the screen.

---

## Preview

![Preview](https://r2.fivemanage.com/WX5Hv6yMgODTgG2WF6rml/image.png)

## Features

- **Server Logo** — Displays a GIF/PNG logo in the top-right corner of the screen.
- **Live Clock** — Shows the current date and time (`DD/MM/YY | HH:MM:SS`) that updates every second.
- **Auto Show on Map Start** — The watermark automatically appears when the client map loads.
- **txAdmin Integration** — Temporarily hides the watermark during txAdmin events (announcement, direct message, player warned) and fades it back in after 1 second.
- **Smooth Fade Animations** — Uses jQuery fade in/out transitions for a clean look.

---

## Requirements

- [RedM](https://redm.gg/) server (fx_version `adamant`)
- txAdmin (optional, for event integration)

---

## Installation

1. Download or clone this repository.
2. Place the folder into your server's `resources` directory.
   ```
   resources/
   └── naufal-watermark/
   ```
3. Add the following line to your `server.cfg`:
   ```
   ensure naufal-watermark
   ```
4. Replace `ui/img/ashland_logo.gif` with your own server logo (recommended size: **120×120px**).
5. Restart your server.

---

## Customization

### Change the Logo
Replace the image file referenced in `ui/index.html`:
```html
<img src="img/YOUR_LOGO.gif" alt="logo" class="logo">
```

### Change Logo Size & Position
Edit `ui/style.css`:
```css
.logo {
    width: 120px;   /* logo width */
    height: 120px;  /* logo height */
    right: 10px;    /* distance from right edge */
    top: 5px;       /* distance from top edge */
}
```

### Change Clock Style
The clock position and font can be adjusted in `ui/style.css` under `.datetime`.

---

## File Structure

```
naufal-watermark/
├── client.lua          # Client-side Lua logic & event handlers
├── fxmanifest.lua      # Resource manifest
└── ui/
    ├── index.html      # NUI layout
    ├── script.js       # Clock update & NUI message handler
    ├── style.css       # Watermark styling
    └── img/            # Logo images (GIF/PNG)
```

---

## License

This resource is open-source and free to use. Credits are appreciated but not required.
