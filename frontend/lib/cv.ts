import type { jsPDF as JsPDF } from 'jspdf';
import { profile } from './profile';

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN = 15;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const BOTTOM_MARGIN = 16;

const INK = [17, 24, 39] as const;
const MUTED = [75, 85, 99] as const;
const ACCENT = [8, 110, 130] as const;

function ascii(value: string): string {
  return value
    .replace(/[–—]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, '-');
}

export async function createCV(): Promise<JsPDF> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const setInk = () => doc.setTextColor(...INK);
  const setMuted = () => doc.setTextColor(...MUTED);
  const setAccent = () => doc.setTextColor(...ACCENT);

  let y = MARGIN;

  const ensureSpace = (needed: number) => {
    if (y + needed > PAGE_HEIGHT - BOTTOM_MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
  };

  const heading = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    setAccent();
    doc.text(ascii(title.toUpperCase()), MARGIN, y);
    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
    y += 5.4;
    setInk();
  };

  const paragraph = (text: string, size = 9.5, lineHeight = 4.5) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    setMuted();
    const lines = doc.splitTextToSize(ascii(text), CONTENT_WIDTH) as string[];
    lines.forEach((line) => {
      ensureSpace(lineHeight);
      doc.text(line, MARGIN, y);
      y += lineHeight;
    });
    setInk();
  };

  const bullet = (text: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    setMuted();
    const lines = doc.splitTextToSize(ascii(text), CONTENT_WIDTH - 5) as string[];
    lines.forEach((line, index) => {
      ensureSpace(4.6);
      if (index === 0) doc.text('-', MARGIN, y);
      doc.text(line, MARGIN + 4, y);
      y += 4.6;
    });
    setInk();
  };

  const linkInline = (
    text: string,
    x: number,
    currentY: number,
    url: string,
  ) => {
    setAccent();
    doc.textWithLink(ascii(text), x, currentY, { url });
    const width = doc.getTextWidth(ascii(text));
    setInk();
    return x + width;
  };

  doc.setProperties({
    title: `${profile.name} - Curriculum Vitae`,
    subject: profile.title,
    author: profile.name,
    keywords: profile.seo.keywords.join(', '),
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  setInk();
  doc.text(ascii(profile.name), MARGIN, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  setAccent();
  doc.text(ascii(profile.title), MARGIN, y);
  y += 5;

  doc.setFontSize(8.7);
  setMuted();
  const contactParts = [profile.location];
  let contactX = MARGIN;
  contactParts.forEach((part) => {
    doc.text(ascii(part), contactX, y);
    contactX += doc.getTextWidth(ascii(part)) + 5;
  });
  contactX = linkInline(profile.email, contactX, y, `mailto:${profile.email}`);
  y += 4.2;

  doc.setFontSize(8.7);
  let linkX = MARGIN;
  linkX = linkInline('GitHub', linkX, y, profile.github);
  doc.setFont('helvetica', 'normal');
  setMuted();
  doc.text('  |  ', linkX, y);
  linkX += doc.getTextWidth('  |  ');
  linkX = linkInline('LinkedIn', linkX, y, profile.linkedin);
  doc.setFont('helvetica', 'normal');
  setMuted();
  doc.text('  |  ', linkX, y);
  linkX += doc.getTextWidth('  |  ');
  linkInline('Portfolio', linkX, y, profile.portfolio);
  y += 5;
  setInk();

  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(0.6);
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
  y += 3;

  heading('Professional Summary');
  paragraph(profile.cv.summary);

  heading('Technical Skills');
  profile.skillCategories.forEach((category) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    setInk();
    const label = `${ascii(category.title)}: `;
    ensureSpace(4.6);
    doc.text(label, MARGIN, y);
    const labelWidth = doc.getTextWidth(label);
    doc.setFont('helvetica', 'normal');
    setMuted();
    const lines = doc.splitTextToSize(
      ascii(category.skills.join(', ')),
      CONTENT_WIDTH - labelWidth,
    ) as string[];
    lines.forEach((line, index) => {
      if (index > 0) {
        ensureSpace(4.6);
        y += 4.6;
        doc.text(line, MARGIN + 4, y);
      } else {
        doc.text(line, MARGIN + labelWidth, y);
      }
    });
    y += 4.6;
    setInk();
  });

  heading('Experience');
  profile.experience.forEach((item) => {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    setInk();
    doc.text(ascii(item.title), MARGIN, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    setMuted();
    doc.text(ascii(item.period), PAGE_WIDTH - MARGIN, y, { align: 'right' });
    y += 4.6;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    setAccent();
    doc.text(ascii(item.subtitle), MARGIN, y);
    y += 4.6;
    if (item.id === 'freelance') {
      profile.cv.experienceBullets.forEach(bullet);
    } else {
      paragraph(item.description);
    }
    y += 2;
  });

  heading('Selected Projects');
  const cvProjects = profile.cv.projectIds
    .map((id) => profile.projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  cvProjects.forEach((project) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    setInk();
    doc.text(ascii(project.title), MARGIN, y);
    if (project.status) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      setMuted();
      doc.text(` (${project.status === 'private' ? 'Private' : 'In development'})`, MARGIN + doc.getTextWidth(ascii(project.title)), y);
    }
    y += 4.2;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.4);
    setMuted();
    doc.text(ascii(project.tags.join(' / ')), MARGIN, y);
    y += 4.2;
    paragraph(project.description, 9.2, 4.3);
    if (project.github || project.live) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      let urlX = MARGIN;
      if (project.github) {
        urlX = linkInline('GitHub', urlX, y, project.github);
        if (project.live) {
          setMuted();
          doc.text('  |  ', urlX, y);
          urlX += doc.getTextWidth('  |  ');
        }
      }
      if (project.live) {
        linkInline('Live demo', urlX, y, project.live);
      }
      y += 4.2;
      setInk();
    }
    y += 2;
  });

  heading('Education');
  profile.experience
    .filter((item) => item.id === 'education')
    .forEach((item) => {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      setInk();
      doc.text(ascii(item.title), MARGIN, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      setMuted();
      doc.text(ascii(item.period), PAGE_WIDTH - MARGIN, y, { align: 'right' });
      y += 4.6;
      doc.setFont('helvetica', 'italic');
      setAccent();
      doc.text(ascii(item.subtitle), MARGIN, y);
      y += 4.4;
      paragraph(item.description);
      y += 1;
    });

  heading('Currently Learning');
  paragraph(profile.learning);

  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    setMuted();
    doc.text(
      `${ascii(profile.name)} - CV`,
      MARGIN,
      PAGE_HEIGHT - 8,
    );
    doc.text(
      `Page ${page} of ${pageCount}`,
      PAGE_WIDTH - MARGIN,
      PAGE_HEIGHT - 8,
      { align: 'right' },
    );
  }

  return doc;
}

export async function downloadCV(): Promise<void> {
  const doc = await createCV();
  doc.save(profile.cv.fileName);
}
