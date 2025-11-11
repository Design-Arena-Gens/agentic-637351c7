import { NextResponse } from "next/server";
import PptxGenJS from "pptxgenjs";
import { slides } from "@/data/slides";

export const runtime = "nodejs";

function sanitize(text: string) {
  return text.replace(/`/g, "");
}

export async function GET() {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_16x9";

  slides.forEach((slide) => {
    const slideView = pptx.addSlide();
    slideView.addText(slide.title, {
      x: 0.5,
      y: 0.3,
      w: 12,
      h: 0.8,
      fontSize: 32,
      bold: true,
      color: "FFFFFF"
    });

    if (slide.subtitle) {
      slideView.addText(sanitize(slide.subtitle), {
        x: 0.5,
        y: 1.2,
        w: 12,
        h: 0.5,
        fontSize: 18,
        color: "C7D2FE"
      });
    }

    if (slide.tag) {
      slideView.addText(slide.tag, {
        x: 0.5,
        y: 1.8,
        w: 3.5,
        h: 0.4,
        fontSize: 16,
        color: "22D3EE",
        bold: true
      });
    }

    const columnWidth = 5.8;
    slide.sections.forEach((section, index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const x = 0.5 + col * (columnWidth + 0.4);
      const y = 2.4 + row * 2.7;

      slideView.addText(section.heading, {
        x,
        y,
        w: columnWidth,
        h: 0.4,
        fontSize: 20,
        color: "BFDBFE",
        bold: true
      });

      slideView.addText(
        section.items.map((entry) => `• ${sanitize(entry)}`).join("\n"),
        {
          x,
          y: y + 0.5,
          w: columnWidth,
          h: 2.1,
          fontSize: 16,
          color: "E2E8F0",
          bullet: false,
          lineSpacing: 28
        }
      );
    });

    if (slide.notes?.length) {
      slideView.addNotes(slide.notes.map(sanitize).join("\n"));
    }
  });

  const arrayBuffer = await pptx.write({
    outputType: "arraybuffer"
  });

  const buffer =
    arrayBuffer instanceof ArrayBuffer
      ? Buffer.from(arrayBuffer)
      : Buffer.from(arrayBuffer as Uint8Array);

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition":
        'attachment; filename="activity4-5-penetration-test.pptx"'
    }
  });
}
