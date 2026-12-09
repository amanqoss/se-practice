# Paperbench

Paperbench helps the fictional Fold House print studio decide how many whole paper packs to open for one run. It runs in a browser with native HTML, CSS and JavaScript modules. Python serves the static files and Node runs the unit tests. No package installation or build step is required.

From the repository root, use Python 3 and Node.js 20 or later. The last command starts the local server and keeps the terminal open.

```sh
cd sis-06/code
node --test estimate.test.mjs
python3 -m http.server 8016 --bind 127.0.0.1
```

Open [Paperbench](http://127.0.0.1:8016/). Submit `MIST` and `61` to see three packs and 14 leftover sheets. To check the hold, submit `SLATE` and `25`, then change the stock to `MIST` and submit again. Each submission replaces the previous result. Stop the local server with Ctrl+C.

| File | Responsibility |
| --- | --- |
| `catalogue.mjs` | Read-only stock records used by both validation and the visible catalogue. |
| `validation.mjs` | Normalize the fields and check quantity, known stock and hold status in order. |
| `estimate.mjs` | Calculate whole packs and leftover sheets, and identify the requested stock. |
| `index.html`, `display.mjs`, `studio.css` | Render the labelled form, catalogue and current estimate. |
| `estimate.test.mjs` | Exercise the shared examples and extra input cases, and check pack arithmetic for every supported quantity. |
