import { expect, test } from "bun:test"
import type {
  AnyCircuitElement,
  NinePointAnchor,
  PcbNoteLine,
  PcbSilkscreenText,
} from "circuit-json"
import { getStackedPngSvgComparison } from "../fixtures/getStackedPngSvgComparison"

const ALIGNMENT_LABELS: Array<{
  alignment: NinePointAnchor
  text: string
  x: number
  y: number
}> = [
  { alignment: "top_left", text: "TL", x: -6, y: 3 },
  { alignment: "top_center", text: "TC", x: 0, y: 3 },
  { alignment: "top_right", text: "TR", x: 6, y: 3 },
  { alignment: "center_left", text: "CL", x: -6, y: 0 },
  { alignment: "center", text: "C", x: 0, y: 0 },
  { alignment: "center_right", text: "CR", x: 6, y: 0 },
  { alignment: "bottom_left", text: "BL", x: -6, y: -3 },
  { alignment: "bottom_center", text: "BC", x: 0, y: -3 },
  { alignment: "bottom_right", text: "BR", x: 6, y: -3 },
]

// Each anchor is where a horizontal and a vertical line cross
const anchorLines: PcbNoteLine[] = [
  ...[-3, 0, 3].map(
    (y): PcbNoteLine => ({
      type: "pcb_note_line",
      pcb_note_line_id: `anchor-row-${y}`,
      x1: -9,
      y1: y,
      x2: 9,
      y2: y,
      layer: "top",
      stroke_width: 0.05,
      color: "#5ed6ff",
    }),
  ),
  ...[-6, 0, 6].map(
    (x): PcbNoteLine => ({
      type: "pcb_note_line",
      pcb_note_line_id: `anchor-column-${x}`,
      x1: x,
      y1: -5,
      x2: x,
      y2: 5,
      layer: "top",
      stroke_width: 0.05,
      color: "#5ed6ff",
    }),
  ),
]

const texts: PcbSilkscreenText[] = ALIGNMENT_LABELS.map(
  ({ alignment, text, x, y }) => ({
    type: "pcb_silkscreen_text",
    pcb_silkscreen_text_id: `silkscreen-text-${alignment}`,
    pcb_component_id: "component1",
    layer: "top",
    text,
    anchor_position: { x, y },
    anchor_alignment: alignment,
    font: "tscircuit2024",
    font_size: 1,
    is_knockout: true,
  }),
)

test("knockout silkscreen text anchor alignments - canvas vs SVG", async () => {
  const circuitJson: AnyCircuitElement[] = [...anchorLines, ...texts]

  const stackedPng = await getStackedPngSvgComparison(circuitJson, {
    width: 760,
    height: 440,
    viewport: { minX: -9.5, maxX: 9.5, minY: -5.5, maxY: 5.5 },
  })

  await expect(stackedPng).toMatchPngSnapshot(import.meta.path)
})
