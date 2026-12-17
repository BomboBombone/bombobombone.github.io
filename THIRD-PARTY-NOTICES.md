# Third-party notices

## EDB Debugger MCP web UI

Portions of `src/styles/global.css` adapt compact debugger layout primitives from the EDB Debugger MCP web UI:

<https://github.com/oakkaya/edb-debugger-mcp/tree/main/web_ui>

Copyright (c) 2026 edb-debugger-mcp

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Spleen bitmap font

The site embeds the Spleen 8x16 bitmap font from [fcambus/spleen](https://github.com/fcambus/spleen), release 2.2.0. The font is distributed under the BSD 2-Clause License; its required notice and disclaimer are in `public/fonts/LICENSE-Spleen.txt`.

## Spleen title font

The header uses a subset of Spleen by Frederic Cambus. See [the Spleen license](public/fonts/LICENSE-Spleen.txt). Regenerate it with FontTools from the repository root.

```sh
pyftsubset public/fonts/spleen-8x16.woff2 --text="BomboBombone.exe" --flavor=woff2 --output-file=src/assets/spleen-title.woff2
```
