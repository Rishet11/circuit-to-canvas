import { expect, test } from "bun:test"
import type { AnyCircuitElement } from "circuit-json"
import { getStackedPngSvgComparison } from "../fixtures/getStackedPngSvgComparison"

// The "MEGA" label of the Arduino Mega 2560 board, as kicad-to-circuit-json
// imports it: a knockout text and four filled rectangles around it. In KiCad
// the knockout box fills the border, so the label is one solid block.
const circuitJson: AnyCircuitElement[] = [
  {
    type: "pcb_silkscreen_text",
    pcb_silkscreen_text_id: "pcb_silkscreen_text_1",
    pcb_component_id: "",
    text: "MEGA",
    anchor_position: { x: 24.4989, y: -9.9964 },
    anchor_alignment: "bottom_left",
    layer: "top",
    font_size: 2.1,
    font: "tscircuit2024",
    is_knockout: true,
  },
  {
    type: "pcb_silkscreen_rect",
    pcb_silkscreen_rect_id: "pcb_silkscreen_rect_1",
    pcb_component_id: "",
    center: { x: 24.5522, y: -8.6214 },
    width: 0.8066,
    height: 3.85,
    layer: "top",
    stroke_width: 0.1,
    is_filled: true,
  },
  {
    type: "pcb_silkscreen_rect",
    pcb_silkscreen_rect_id: "pcb_silkscreen_rect_2",
    pcb_component_id: "",
    center: { x: 29.6489, y: -10.2447 },
    width: 11,
    height: 0.6034,
    layer: "top",
    stroke_width: 0.1,
    is_filled: true,
  },
  {
    type: "pcb_silkscreen_rect",
    pcb_silkscreen_rect_id: "pcb_silkscreen_rect_3",
    pcb_component_id: "",
    center: { x: 34.7456, y: -8.6214 },
    width: 0.8066,
    height: 3.85,
    layer: "top",
    stroke_width: 0.1,
    is_filled: true,
  },
  {
    type: "pcb_silkscreen_rect",
    pcb_silkscreen_rect_id: "pcb_silkscreen_rect_4",
    pcb_component_id: "",
    center: { x: 29.6489, y: -7.0489 },
    width: 11,
    height: 0.705,
    layer: "top",
    stroke_width: 0.1,
    is_filled: true,
  },
]

test("knockout silkscreen text inside a border - canvas vs SVG", async () => {
  const stackedPng = await getStackedPngSvgComparison(circuitJson, {
    width: 800,
    height: 320,
    viewport: {
      minX: 23.4,
      maxX: 35.9,
      minY: -11.1,
      maxY: -6.1,
    },
  })

  await expect(stackedPng).toMatchPngSnapshot(import.meta.path)
})
