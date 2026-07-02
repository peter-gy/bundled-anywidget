import importlib.metadata
import pathlib

import traitlets

from ._anywidget_bundle import Bundle, BundledWidget

try:
    __version__ = importlib.metadata.version("bundled_anywidget")
except importlib.metadata.PackageNotFoundError:
    __version__ = "unknown"


_WIDGET_BUNDLE = Bundle(
    static_dir=pathlib.Path(__file__).parent / "static",
    dev_server_env="BUNDLED_ANYWIDGET_VITE_DEV_SERVER",
    dev_entry="js/widget/index.ts?anywidget",
)


class Widget(BundledWidget):
    bundle = _WIDGET_BUNDLE
    value = traitlets.Int(0).tag(sync=True)
