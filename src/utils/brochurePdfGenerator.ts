import {
  CAPABILITIES,
  COMPANY_META,
  FIRM_METRICS,
  INSTITUTIONAL_CLIENTS,
  ProjectItem,
  PROJECTS,
  SAFETY_QUALITY_STANDARDS,
} from '../data/siteData';

const PAGE_W = 595.28; // A4 portrait points
const PAGE_H = 841.89;
const MARGIN_X = 42;
const TOP_Y = 796;
const BOTTOM_Y = 56;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

function toSafePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, '--')
    .replace(/\u2013/g, '-')
    .replace(/\u00B7/g, '|')
    .replace(/\u00B1/g, '+/-')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B0/g, ' deg')
    .replace(/\u2026/g, '...')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function pdfEscape(str: string): string {
  return toSafePdfText(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = toSafePdfText(text).trim().split(/\s+/);
  if (words.length === 0 || (words.length === 1 && words[0] === '')) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  if (current) lines.push(current);
  return lines;
}

class PdfCanvasBuilder {
  private pages: string[][] = [];
  private ops: string[] = [];
  private cursorY = TOP_Y;

  constructor() {
    this.startPage(true);
  }

  private startPage(isFirst: boolean) {
    if (this.ops.length > 0) {
      this.pages.push(this.ops);
    }
    this.ops = [];
    if (isFirst) {
      this.cursorY = TOP_Y;
    } else {
      // Quiet running header on continuation pages
      this.ops.push('0.078 0.212 0.490 rg');
      this.ops.push(`${MARGIN_X} ${PAGE_H - 30} ${CONTENT_W} 1.5 re f`);
      this.ops.push('BT /F2 8 Tf 0.078 0.212 0.490 rg');
      this.ops.push(
        `1 0 0 1 ${MARGIN_X} ${PAGE_H - 23} Tm (${pdfEscape('FOCAL POINT PROJECTS LIMITED | CORPORATE PORTFOLIO & CASE STUDIES')}) Tj ET`
      );
      this.cursorY = PAGE_H - 54;
    }
  }

  ensureSpace(requiredHeight: number) {
    if (this.cursorY - requiredHeight < BOTTOM_Y) {
      this.startPage(false);
    }
  }

  drawRect(x: number, yBottom: number, w: number, h: number, r: number, g: number, b: number) {
    this.ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
    this.ops.push(`${x.toFixed(2)} ${yBottom.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
  }

  drawRule(y: number, r = 0.85, g = 0.87, b = 0.91, thickness = 0.6) {
    this.drawRect(MARGIN_X, y, CONTENT_W, thickness, r, g, b);
  }

  drawText(
    text: string,
    x: number,
    y: number,
    font: 'F1' | 'F2' | 'F3' | 'F4',
    size: number,
    r = 0.06,
    g = 0.09,
    b = 0.16
  ) {
    this.ops.push(`BT /${font} ${size} Tf ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
    this.ops.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${pdfEscape(text)}) Tj ET`);
  }

  addGap(pts: number) {
    this.cursorY -= pts;
  }

  writeWrapped(
    text: string,
    maxChars: number,
    font: 'F1' | 'F2' | 'F3' | 'F4',
    size: number,
    lineHeight: number,
    x = MARGIN_X,
    color: [number, number, number] = [0.22, 0.27, 0.35]
  ) {
    const lines = wrapLines(text, maxChars);
    for (const line of lines) {
      this.ensureSpace(lineHeight);
      this.drawText(line, x, this.cursorY, font, size, color[0], color[1], color[2]);
      this.cursorY -= lineHeight;
    }
  }

  get y(): number {
    return this.cursorY;
  }

  setY(nextY: number) {
    this.cursorY = nextY;
  }

  finalizePdfBytes(): Uint8Array {
    if (this.ops.length > 0) {
      this.pages.push(this.ops);
    }

    const totalPages = this.pages.length;
    const finalizedPages = this.pages.map((pageOps, idx) => {
      const footerOps = [
        `0.85 0.87 0.91 rg ${MARGIN_X} 34 ${CONTENT_W} 0.6 re f`,
        `BT /F1 8 Tf 0.42 0.46 0.54 rg 1 0 0 1 ${MARGIN_X} 21 Tm (${pdfEscape(
          `${COMPANY_META.name} (${COMPANY_META.rcNumber}) | ${COMPANY_META.email} | +234 806 117 5661`
        )}) Tj ET`,
        `BT /F3 8 Tf 0.42 0.46 0.54 rg 1 0 0 1 ${(PAGE_W - MARGIN_X - 54).toFixed(2)} 21 Tm (${pdfEscape(
          `Page ${idx + 1} / ${totalPages}`
        )}) Tj ET`,
      ];
      return [...pageOps, ...footerOps].join('\n');
    });

    // Assemble strict PDF 1.4 objects
    const objects: string[] = [];
    // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold, 5: F3 Courier, 6: F4 Courier-Bold
    objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    const pageObjIds: number[] = [];
    const firstPageObjId = 7;

    for (let i = 0; i < finalizedPages.length; i += 1) {
      pageObjIds.push(firstPageObjId + i * 2);
    }

    objects.push(
      `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${
        finalizedPages.length
      } >>\nendobj\n`
    );
    objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
    objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
    objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n');
    objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold >>\nendobj\n');

    for (let i = 0; i < finalizedPages.length; i += 1) {
      const pageId = firstPageObjId + i * 2;
      const contentId = pageId + 1;
      const streamData = finalizedPages[i];
      objects.push(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
      );
      objects.push(
        `${contentId} 0 obj\n<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream\nendobj\n`
      );
    }

    const header = '%PDF-1.4\n';
    let body = header;
    const offsets: number[] = [0];

    for (const obj of objects) {
      offsets.push(body.length);
      body += obj;
    }

    const xrefOffset = body.length;
    let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i < offsets.length; i += 1) {
      xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }

    const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    const fullPdf = body + xref + trailer;

    const bytes = new Uint8Array(fullPdf.length);
    for (let i = 0; i < fullPdf.length; i += 1) {
      bytes[i] = fullPdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }
}

export function buildCorporatePortfolioPdf(
  selectedProjects: ProjectItem[] = PROJECTS
): Uint8Array {
  const pdf = new PdfCanvasBuilder();

  // Masthead Cobalt Hero Band
  const mastH = 108;
  pdf.drawRect(MARGIN_X, PAGE_H - MARGIN_X - mastH + 14, CONTENT_W, mastH, 0.078, 0.212, 0.49);
  pdf.drawText(
    'CORPORATE CAPABILITY & CASE STUDY PORTFOLIO',
    MARGIN_X + 18,
    PAGE_H - MARGIN_X - 6,
    'F4',
    8.5,
    0.58,
    0.77,
    0.99
  );
  pdf.drawText(
    'Focal Point Projects Limited',
    MARGIN_X + 18,
    PAGE_H - MARGIN_X - 28,
    'F2',
    20,
    1,
    1,
    1
  );
  pdf.drawText(
    `Civil, Structural Steel, Deep Piling & Turnkey EPC Engineering | ${COMPANY_META.rcNumber}`,
    MARGIN_X + 18,
    PAGE_H - MARGIN_X - 46,
    'F1',
    9.5,
    0.88,
    0.93,
    0.99
  );
  pdf.drawText(
    `"${COMPANY_META.tagline}"  --  HQ: ${COMPANY_META.headquarters}`,
    MARGIN_X + 18,
    PAGE_H - MARGIN_X - 68,
    'F1',
    8.5,
    0.78,
    0.86,
    0.96
  );

  pdf.setY(PAGE_H - MARGIN_X - mastH - 8);

  // Positioning statement
  pdf.writeWrapped(COMPANY_META.positioningStatement, 86, 'F2', 11.5, 16, MARGIN_X, [0.06, 0.09, 0.16]);
  pdf.addGap(6);

  // Key Firm Metrics 4-column Strip
  const metricColW = CONTENT_W / 4;
  pdf.drawRect(MARGIN_X, pdf.y - 40, CONTENT_W, 44, 0.965, 0.973, 0.98);
  FIRM_METRICS.forEach((m, idx) => {
    const colX = MARGIN_X + idx * metricColW + 10;
    pdf.drawText(m.value, colX, pdf.y - 16, 'F4', 12, 0.078, 0.212, 0.49);
    pdf.drawText(m.label, colX, pdf.y - 31, 'F1', 7.5, 0.35, 0.4, 0.48);
  });
  pdf.setY(pdf.y - 58);

  // Section 01: Core Capabilities
  pdf.drawText('01. MULTIDISCIPLINARY CAPABILITIES', MARGIN_X, pdf.y, 'F4', 9.5, 0.078, 0.212, 0.49);
  pdf.addGap(6);
  pdf.drawRule(pdf.y);
  pdf.addGap(14);

  for (const cap of CAPABILITIES) {
    pdf.ensureSpace(64);
    pdf.drawText(`${cap.number} ${cap.title}`, MARGIN_X, pdf.y, 'F2', 10.5, 0.06, 0.09, 0.16);
    pdf.drawText(
      `Benchmark: ${cap.benchmarkValue}`,
      PAGE_W - MARGIN_X - 130,
      pdf.y,
      'F4',
      8.5,
      0.078,
      0.212,
      0.49
    );
    pdf.addGap(13);
    pdf.writeWrapped(cap.summary, 94, 'F1', 8.8, 12.2, MARGIN_X, [0.25, 0.3, 0.38]);
    pdf.writeWrapped(
      `Deliverables: ${cap.deliverables.join(' | ')}`,
      98,
      'F1',
      8,
      11.2,
      MARGIN_X + 8,
      [0.4, 0.45, 0.53]
    );
    pdf.addGap(8);
  }

  // Section 02: QA / HSE Standards
  pdf.ensureSpace(120);
  pdf.addGap(4);
  pdf.drawText('02. SAFETY, QUALITY & COMPLIANCE BENCHMARKS', MARGIN_X, pdf.y, 'F4', 9.5, 0.078, 0.212, 0.49);
  pdf.addGap(6);
  pdf.drawRule(pdf.y);
  pdf.addGap(14);

  for (const pillar of SAFETY_QUALITY_STANDARDS) {
    pdf.ensureSpace(36);
    pdf.drawText(
      `${pillar.number} [${pillar.code}] ${pillar.title}`,
      MARGIN_X,
      pdf.y,
      'F2',
      9.2,
      0.06,
      0.09,
      0.16
    );
    pdf.drawText(pillar.metric, PAGE_W - MARGIN_X - 105, pdf.y, 'F4', 8.5, 0.05, 0.45, 0.35);
    pdf.addGap(11);
    pdf.writeWrapped(pillar.description, 96, 'F1', 8.3, 11.4, MARGIN_X + 8, [0.28, 0.33, 0.42]);
    pdf.addGap(5);
  }

  pdf.ensureSpace(34);
  pdf.writeWrapped(
    `Institutional Trust: ${INSTITUTIONAL_CLIENTS.join(' | ')}`,
    96,
    'F1',
    8.2,
    11.5,
    MARGIN_X,
    [0.078, 0.212, 0.49]
  );

  // Section 03: Executed Project Case Studies
  pdf.ensureSpace(135);
  pdf.addGap(10);
  pdf.drawText(
    `03. PROJECT CASE STUDY SUMMARY (${selectedProjects.length} COMMISSIONS)`,
    MARGIN_X,
    pdf.y,
    'F4',
    9.5,
    0.078,
    0.212,
    0.49
  );
  pdf.addGap(6);
  pdf.drawRule(pdf.y);
  pdf.addGap(16);

  selectedProjects.forEach((project, idx) => {
    pdf.ensureSpace(128);
    const numLabel = String(idx + 1).padStart(2, '0');
    pdf.drawRect(MARGIN_X, pdf.y - 16, CONTENT_W, 20, 0.955, 0.965, 0.985);
    pdf.drawText(`${numLabel}. ${project.title}`, MARGIN_X + 8, pdf.y - 10, 'F2', 10, 0.06, 0.09, 0.16);
    pdf.drawText(
      `${project.status.toUpperCase()} | ${project.year}`,
      PAGE_W - MARGIN_X - 106,
      pdf.y - 10,
      'F4',
      8,
      0.078,
      0.212,
      0.49
    );
    pdf.setY(pdf.y - 28);

    pdf.drawText(
      `Sector: ${project.sector}  |  Location: ${project.location}  |  Client: ${project.client}`,
      MARGIN_X + 8,
      pdf.y,
      'F1',
      8.2,
      0.38,
      0.43,
      0.52
    );
    pdf.addGap(12);

    const metricLine = project.metrics.map((m) => `${m.value} (${m.label})`).join('   |   ');
    pdf.drawText(`Key Metrics: ${metricLine}`, MARGIN_X + 8, pdf.y, 'F4', 8.2, 0.078, 0.212, 0.49);
    pdf.addGap(12);

    pdf.writeWrapped(`Scope Summary: ${project.summary}`, 94, 'F1', 8.4, 11.4, MARGIN_X + 8, [0.18, 0.22, 0.29]);
    pdf.writeWrapped(`Challenge: ${project.challenge}`, 94, 'F1', 8.2, 11.2, MARGIN_X + 8, [0.3, 0.35, 0.43]);
    pdf.writeWrapped(`Solution: ${project.solution}`, 94, 'F1', 8.2, 11.2, MARGIN_X + 8, [0.22, 0.27, 0.35]);
    pdf.addGap(10);
  });

  // Closing Direct Consultation & Regional Footprint Block
  pdf.ensureSpace(95);
  pdf.drawRule(pdf.y + 4, 0.078, 0.212, 0.49, 1.2);
  pdf.addGap(14);
  pdf.drawText('CORPORATE HEADQUARTERS & TENDER ENQUIRIES', MARGIN_X, pdf.y, 'F4', 9.2, 0.078, 0.212, 0.49);
  pdf.addGap(14);
  pdf.drawText(
    `${COMPANY_META.name} (${COMPANY_META.rcNumber})`,
    MARGIN_X,
    pdf.y,
    'F2',
    10,
    0.06,
    0.09,
    0.16
  );
  pdf.addGap(12);
  pdf.drawText(
    `Headquarters: ${COMPANY_META.headquarters}`,
    MARGIN_X,
    pdf.y,
    'F1',
    8.6,
    0.22,
    0.27,
    0.35
  );
  pdf.addGap(12);
  pdf.drawText(
    `Direct Lines: +234 806 117 5661  |  +234 807 097 5290  |  +234 803 934 6862`,
    MARGIN_X,
    pdf.y,
    'F3',
    8.4,
    0.22,
    0.27,
    0.35
  );
  pdf.addGap(12);
  pdf.drawText(
    `Enquiries & Pre-Qualification: ${COMPANY_META.email}`,
    MARGIN_X,
    pdf.y,
    'F2',
    8.8,
    0.078,
    0.212,
    0.49
  );
  pdf.addGap(12);
  pdf.drawText(
    'Operating Hubs: Ikeja HQ (Lagos) | Victoria Island (Lagos) | Ogun Industrial Corridor | Abuja FCT',
    MARGIN_X,
    pdf.y,
    'F1',
    8,
    0.4,
    0.45,
    0.53
  );

  return pdf.finalizePdfBytes();
}

export function triggerBrochurePdfDownload(
  scope: 'all' | 'featured' = 'all'
): void {
  const list =
    scope === 'featured' ? PROJECTS.filter((p) => p.featured) : PROJECTS;
  const pdfBytes = buildCorporatePortfolioPdf(list);
  const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download =
    scope === 'featured'
      ? 'Focal-Point-Projects-Executive-Summary.pdf'
      : 'Focal-Point-Projects-Corporate-Portfolio.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
