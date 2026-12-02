# Nepal EV Hub

Website for Nepal EV Hub, Suryabinayak-6, Bhaktapur: EV parts, accessories and repairs.

A scroll-driven 3D page: the car comes apart to show each product we sell and fit
(LED headlights, rim lights, ambient light, mats, door logo light, under-armour protector,
mud guards, 360° camera, dash cam, screen protector, EV chargers), then the repair section
and the contact form.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: layout, styles, 3D scenes (Three.js, GSAP, Lenis from CDN) |
| `assets/suv.glb` | The 3D car |
| `assets/studio.hdr` | Studio lighting |
| `assets/logo_white_text.svg` | Logo |
| `assets/car-model.js`, `assets/studio-hdr.js` | Copies of the car and lighting, used only when `index.html` is opened by double-clicking |
| `assets/team/` | Team photos: `basant.jpg`, `sachin.jpg`, `aashish.jpg` (initials show until added) |

## Run it

Double-click `index.html`, or serve the folder over http, for example:

```
npx serve .
```

On GitHub: Settings → Pages → branch `main`, folder `/ (root)`.

## Contact

- Phone: +977 981-3136342
- Email: nepalrvhub4@gmail.com

Developed by [Basant Tamang](https://basanttamang.com.np).
