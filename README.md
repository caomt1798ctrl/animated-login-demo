# Animated Login Demo

Small static demo: an animated, client-side login UI. This repo is intentionally minimal — no build system or backend.

## Files
- `test.html` — entry point (animated login UI).
- `styles.css` — styles and animations.
- `script.js` — client-side validation, show/hide password, simulated login loading and success animation.

## Quick start

PowerShell (open file directly):
```powershell
Start-Process "msedge" -ArgumentList "file:///c:/Users/caomt/OneDrive/Desktop/Tuan/code/test.html"
```

PowerShell (serve via Python if installed):
```powershell
# from repo root
python -m http.server 8000
Start-Process "msedge" -ArgumentList "http://localhost:8000"
```

cmd.exe (open file directly):
```cmd
start "" "file:///c:/Users/caomt/OneDrive/Desktop/Tuan/code/test.html"
```

cmd.exe (serve via Python if installed):
```cmd
python -m http.server 8000
start "" "http://localhost:8000"
```

## Notes
- Demo only — no authentication backend; submitting the form simulates a login and shows a success animation.
- Keep changes lightweight and file-local (add `styles.css` or `script.js` edits) unless you want to introduce a build system.
- Accessibility: basic ARIA attributes are included; improvements welcome.

## Next steps (optional)
- Add a small PowerShell static-server script if you don't have Python.
- Add deploy/hosting instructions (GitHub Pages, Netlify) if you want to publish the demo.

Contributions: open an issue or submit a PR. Small, self-contained changes are preferred.