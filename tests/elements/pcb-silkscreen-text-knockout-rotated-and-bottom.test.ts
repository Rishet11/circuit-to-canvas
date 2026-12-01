import { expect, test } from "bun:test"
import type {
  AnyCircuitElement,
  PcbNoteLine,
  PcbSilkscreenText,
} from "circuit-json"
import { getStackedPngSvgComparison } from "../fixtures/getStackedPngSvgComparison"

// Each anchor is where a horizontal and a vertical line cross
const anchorLines: PcbNoteLine[] = [-3, 3].flatMap(
  (position): PcbNoteLine[] => [
    {
      type: "pcb_note_line",
      pcb_note_line_id: `anchor-row-${position}`,
      x1: -8,
      y1: position,
      x2: 8,
      y2: position,
      layer: "top",
      stroke_width: 0.05,
      color: "#5ed6ff",
    },
    {
      type: "pcb_note_line",
      pcb_note_line_id: `anchor-column-${position}`,
      x1: position,
      y1: -7,
      x2: position,
      y2: 7,
      layer: "top",
      stroke_width: 0.05,
      color: "#5ed6ff",
    },
  ],
)

const texts: PcbSilkscreenText[] = [
  {
    type: "pcb_silkscreen_text",
    pcb_silkscreen_text_id: "top-rotated-90",
    pcb_component_id: "component1",
    layer: "top",
    text: "GND",
    anchor_position: { x: -3, y: 3 },
    anchor_alignment: "bottom_left",
    font: "tscircuit2024",
    font_size: 1,
    ccw_rotation: 90,
    is_knockout: true,
  },
  {
    type: "pcb_silkscreen_text",
    pcb_silkscreen_text_id: "top-rotated-45",
    pcb_component_id: "component1",
    layer: "top",
    text: "R45",
    anchor_position: { x: 3, y: 3 },
    anchor_alignment: "top_right",
    font: "tscircuit2024",
    font_size: 1,
    ccw_rotation: 45,
    is_knockout: true,
  },
  {
    type: "pcb_silkscreen_text",
    pcb_silkscreen_text_id: "bottom-layer",
    pcb_component_id: "component1",
    layer: "bottom",
    text: "BOT",
    anchor_position: { x: -3, y: -3 },
    anchor_alignment: "bottom_left",
    font: "tscircuit2024",
    font_size: 1,
    is_knockout: true,
  },
  {
    type: "pcb_silkscreen_text",
    pcb_silkscreen_text_id: "bottom-layer-rotated-90",
    pcb_component_id: "component1",
    layer: "bottom",
    text: "B90",
    anchor_position: { x: 3, y: -3 },
    anchor_alignment: "top_right",
    font: "tscircuit2024",
    font_size: 1,
    ccw_rotation: 90,
    is_knockout: true,
  },
]

test("rotated and bottom-layer knockout silkscreen text - canvas vs SVG", async () => {
  const circuitJson: AnyCircuitElement[] = [...anchorLines, ...texts]

  const stackedPng = await getStackedPngSvgComparison(circuitJson, {
    width: 640,
    height: 560,
    viewport: { minX: -8, maxX: 8, minY: -7, maxY: 7 },
  })

  await expect(stackedPng).toMatchPngSnapshot(import.meta.path)
})
