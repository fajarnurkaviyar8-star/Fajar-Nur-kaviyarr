import { jsPDF } from 'jspdf';
import { getPortfolioData } from '../data/portfolioData';
import type { LanguageCode } from '../context/AppSettingsContext';

export function downloadCVAsPdf(language: LanguageCode): string {
  const { contactInfo, educationList, experienceList, featuredProject, skillsData, hobbiesData } =
    getPortfolioData(language);
  const isId = language === 'id';

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const maxWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 16;
  let y = 18;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      y = 18;
    }
  };

  const drawWrappedText = (
    text: string,
    options: {
      fontSize?: number;
      fontStyle?: 'normal' | 'bold' | 'italic';
      color?: [number, number, number];
      x?: number;
      width?: number;
      lineHeight?: number;
    } = {}
  ) => {
    const {
      fontSize = 9.5,
      fontStyle = 'normal',
      color = [51, 65, 85],
      x = marginX,
      width = maxWidth,
      lineHeight = 4.5,
    } = options;

    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, width) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(217, 45, 32); // Accent coral-red formal print tone
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  };

  // Top accent rule
  doc.setFillColor(255, 82, 82);
  doc.rect(marginX, 11, 24, 1.4, 'F');

  // Header: Full Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(contactInfo.name, marginX, y);
  y += 6.5;

  // Subtitle: Role & University
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(217, 45, 32);
  const subtitle = `${isId ? 'Mahasiswa Sistem Informasi' : 'Information Systems Student'}  |  ${contactInfo.university}`;
  doc.text(subtitle, marginX, y);
  y += 5.5;

  // Contact line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const contactLine = `Email: ${contactInfo.email}   |   WhatsApp: ${contactInfo.phoneWhatsapp}   |   ${contactInfo.locationGeneral}`;
  const contactLines = doc.splitTextToSize(contactLine, maxWidth) as string[];
  for (const cLine of contactLines) {
    doc.text(cLine, marginX, y);
    y += 4.2;
  }

  y += 1.5;
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.4);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 4;

  // 1. Ringkasan Profil / Profile Summary
  drawSectionHeading(isId ? 'Ringkasan Profil' : 'Profile Summary');
  const summaryText = isId
    ? 'Mahasiswa aktif Program Studi Sistem Informasi di Universitas Komputama Majenang (UNIKMA) dengan latar belakang kejuruan dari SMK Farmasi Majenang. Memiliki ketertarikan tinggi pada pemrograman desktop, struktur basis data relasional, dan pengembangan sistem otomasi. Memiliki pengalaman kerja nyata dalam industri percetakan dan media periklanan melalui Praktik Kerja Lapangan (PKL) di CV. Mulya Mediatama Advertising yang menanamkan kedisiplinan kerja, ketelitian teknis, etos kerja tinggi, dan kerja sama tim.'
    : 'Active Information Systems undergraduate student at Universitas Komputama Majenang (UNIKMA) with a vocational background from SMK Farmasi Majenang. Passionate about desktop programming, relational database design, and automation system development. Possesses real industry experience in printing and advertising media through Field Work Practice (PKL) at CV. Mulya Mediatama Advertising, instilling strong work discipline, technical precision, work ethic, and teamwork.';
  drawWrappedText(summaryText, { fontSize: 9.5, color: [30, 41, 59], lineHeight: 4.5 });

  // 2. Riwayat Pendidikan / Education History
  drawSectionHeading(isId ? 'Riwayat Pendidikan' : 'Education History');
  for (const edu of educationList) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.institution, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    const metaText = `${edu.period} • ${edu.location}`;
    doc.text(metaText, pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(14, 116, 144);
    doc.text(edu.degreeOrMajor, marginX, y);
    y += 4.5;

    drawWrappedText(edu.description, { fontSize: 9, color: [51, 65, 85], lineHeight: 4.2 });
    y += 2;
  }

  // 3. Pengalaman Kerja (PKL)
  drawSectionHeading(isId ? 'Pengalaman Kerja & Praktik Lapangan' : 'Work & Field Practice Experience');
  for (const exp of experienceList) {
    ensureSpace(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(exp.companyOrContext, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(exp.location, pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(217, 45, 32);
    doc.text(`${exp.title} (${exp.type})`, marginX, y);
    y += 4.5;

    drawWrappedText(exp.description, { fontSize: 9, color: [51, 65, 85], lineHeight: 4.2 });
    y += 1;

    for (const act of exp.activities) {
      drawWrappedText(`•  ${act}`, {
        fontSize: 8.8,
        color: [51, 65, 85],
        x: marginX + 2,
        width: maxWidth - 2,
        lineHeight: 4.1,
      });
    }
    y += 2;
  }

  // 4. Proyek Sistem Informasi
  drawSectionHeading(isId ? 'Proyek Sistem Informasi' : 'Information Systems Project');
  ensureSpace(22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  const projTitleLines = doc.splitTextToSize(featuredProject.title, maxWidth - 45) as string[];
  doc.text(projTitleLines, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(featuredProject.period, pageWidth - marginX, y, { align: 'right' });
  y += projTitleLines.length * 4.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(14, 116, 144);
  doc.text(
    `${isId ? 'Teknologi:' : 'Technologies:'} Visual Studio 2012, Visual Basic .NET (VB.NET), Microsoft Access 2013`,
    marginX,
    y
  );
  y += 4.5;

  drawWrappedText(featuredProject.description, { fontSize: 9, color: [51, 65, 85], lineHeight: 4.2 });
  y += 1.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  doc.text(isId ? 'Fitur Utama:' : 'Key Features:', marginX, y);
  y += 4;

  for (const feat of featuredProject.features) {
    drawWrappedText(`•  ${feat.title}: ${feat.description}`, {
      fontSize: 8.8,
      color: [51, 65, 85],
      x: marginX + 2,
      width: maxWidth - 2,
      lineHeight: 4.1,
    });
  }
  y += 1.5;

  // 5. Keterampilan Teknis
  drawSectionHeading(isId ? 'Keterampilan Teknis' : 'Technical Skills');
  for (const skill of skillsData) {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`•  ${skill.name}`, marginX, y);
    y += 4;
    drawWrappedText(skill.levelDescription, {
      fontSize: 8.6,
      color: [71, 85, 105],
      x: marginX + 4,
      width: maxWidth - 4,
      lineHeight: 3.9,
    });
    y += 1;
  }

  // 6. Minat & Hobi
  drawSectionHeading(isId ? 'Minat & Hobi' : 'Interests & Hobbies');
  for (const hobby of hobbiesData) {
    drawWrappedText(`•  ${hobby.title}: ${hobby.description}`, {
      fontSize: 8.8,
      color: [51, 65, 85],
      x: marginX + 1,
      width: maxWidth - 1,
      lineHeight: 4.1,
    });
    y += 1;
  }

  const fileName = isId ? 'CV_Fajar_Nur_Kaviyar.pdf' : 'CV_Fajar_Nur_Kaviyar_EN.pdf';
  doc.save(fileName);
  return fileName;
}
