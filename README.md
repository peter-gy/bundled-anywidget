# bundled_anywidget

Example to use Vite for bundling potentially heavy JS sources of an [anywidget](https://github.com/manzt/anywidget).
The widget exposes one small JavaScript entrypoint to anywidget,
then loads larger generated chunks through synced traitlets when the browser renders the widget.

## Try it

```sh
uv sync
uv build
uv run jupyter lab example.ipynb
```

```py
from bundled_anywidget import Widget

Widget()
```

## Bundle Shape

`pnpm run build` writes a small anywidget entry plus Vite chunks:

| File                                                | Purpose                  |
| --------------------------------------------------- | ------------------------ |
| `src/bundled_anywidget/static/widget.js`            | anywidget `_esm` entry   |
| `src/bundled_anywidget/static/widget.css`           | anywidget `_css` asset   |
| `src/bundled_anywidget/static/chunks/widget-app.js` | React app entry chunk    |
| `src/bundled_anywidget/static/chunks/react-*.js`    | React vendor chunk       |
| `src/bundled_anywidget/static/chunks/emotion-*.js`  | Emotion vendor chunk     |
| `src/bundled_anywidget/static/chunks/mui-*.js`      | Material UI vendor chunk |

`widget.js` stays small so anywidget initialization can finish quickly. Its
`render` function starts the app load, then asks the Python model for each chunk
that Vite produced.

## Interaction

```mermaid
sequenceDiagram
    participant Vite
    participant Static as Static files
    participant Widget as Python widget
    participant Browser as Browser entry

    Vite->>Static: Build widget.js, widget.css, chunks/*
    Widget->>Static: Read widget.js and widget.css
    Widget-->>Browser: Expose _esm and _css through anywidget
    Browser->>Browser: render() calls loadApp("chunks/widget-app.js")
    loop App chunk and vendor chunks
        Browser->>Widget: Set _anywidget_bundle_module_request = {seq, path}
        Widget->>Static: Validate path and read chunk source
        Widget-->>Browser: Set _anywidget_bundle_module_response = {seq, path, source}
    end
    Browser->>Browser: Rewrite relative imports to blob URLs
    Browser->>Browser: import() widget-app.js and render
```

The request traitlet carries a `{seq, path}` pair. The browser waits for a
response with the same `seq`, so multiple chunk reads can share the same model
state while each response stays matched to its request. The Python widget reads
paths below `static/chunks/` and returns the JavaScript source. The browser turns
that source into blob-backed ES modules, rewrites relative imports to the fetched
chunk URLs, and imports the React app.
