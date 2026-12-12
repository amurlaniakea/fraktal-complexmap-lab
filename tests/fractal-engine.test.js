// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { iteratePoint, renderFractalBuffer, getPrecisionStatus, mapPaletteRgb } from "../core/fractal-engine.js";
test("Mandelbrot origin bounded", () => { const r = iteratePoint("mandelbrot", 0, 0, 0, 0, 50); assert.equal(r.escaped, false); });
test("IEEE 754 zoom thresholds", () => { assert.equal(getPrecisionStatus(1).level, "nominal"); assert.equal(getPrecisionStatus(2e15).level, "critical"); });
test("Buffer and SPDX check", () => { const b = renderFractalBuffer({ width: 8, height: 8, maxIter: 20 }); assert.equal(b.escapeBuffer instanceof Float64Array, true); assert.deepEqual(mapPaletteRgb(-1), [6, 9, 18]); assert.match(fs.readFileSync("core/fractal-engine.js", "utf8"), /AGPL-3\.0-or-later/); });
