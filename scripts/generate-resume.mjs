/**
 * Generates public/resume.pdf — a minimal, valid, text-based PDF resume.
 * No external dependencies: it writes raw PDF syntax with base-14 fonts.
 * Run: node scripts/generate-resume.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, "..", "public", "resume.pdf");

const PAGE_W = 595.28; // A4
const PAGE_H = 841.89;
const MARGIN = 48;

const esc = (s) =>
  String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

/** Build a text-showing operator for one line. */
const T = (x, y, size, font, text) =>
  `BT /${font} ${size} Tf ${x} ${y} Td (${esc(text)}) Tj ET\n`;
const TL = (x, y, size, font, text, leading) =>
  `BT /${font} ${size} Tf ${leading} TL ${x} ${y} Td (${esc(text)}) Tj T* ET\n`;

const lines = [];

const section = (title) => {
  lines.push(`0.25 0.30 0.62 rg 0 ${y - 4} 595.28 1 re f`);
  lines.push(T(MARGIN, y - 20, 13, "F2", title.toUpperCase()));
  y -= 40;
};

const item = (title, sub) => {
  lines.push(T(MARGIN, y, 11.5, "F2", title));
  y -= 14;
  if (sub) {
    lines.push(T(MARGIN + 12, y, 10, "F1", sub));
    y -= 14;
  }
  y -= 4;
};

const bullet = (text) => {
  lines.push(T(MARGIN + 12, y, 10, "F1", `- ${text}`));
  y -= 14;
};

const para = (text) => {
  lines.push(TL(MARGIN, y, 10, "F1", text, 14));
  y -= 14 * (1 + Math.floor(text.length / 105));
};

// ---------------------------------------------------------------- page build
let y = PAGE_H - MARGIN;

lines.push(`0.09 0.13 0.30 rg 0 ${PAGE_H - 92} 595.28 92 re f`);
lines.push(T(MARGIN, PAGE_H - 46, 24, "F2", "Prabhanshu Shukla"));
lines.push(T(MARGIN, PAGE_H - 66, 12, "F1", "Full-Stack .NET Developer  |  Software Engineer  |  Problem Solver"));
lines.push(T(MARGIN, PAGE_H - 82, 10, "F1", "India  |  prabhupandit82@gmail.com  |  github.com/thePrabhanshu-dev"));
y = PAGE_H - 120;

section("Professional Summary");
para(
  "Full-Stack .NET Developer with professional experience building web applications, REST APIs, database-driven applications, enterprise integrations, automation solutions and responsive websites. Worked on government website projects, enterprise applications, SAP integrations, reporting systems and automation solutions."
);

section("Experience");
item("Aviner Innovative Solution - .NET Developer");
para(
  "Indian Coast Guard website development and maintenance using .NET technologies. Built and maintained the government web platform, iterating on features and resolving production issues."
);
item("Techpile Technology Pvt. Ltd. - Junior .NET Developer / Intern");
para(
  "Worked with the .NET technology stack on web application development, building application features and supporting enterprise development tasks."
);
item("VVDN Technologies - Python Tester");
para(
  "Approximately one year of experience testing software, validating functional behaviour and reporting defects."
);

section("Technical Skills");
bullet("Frontend: HTML5, CSS3, JavaScript, jQuery, Responsive Web Design");
bullet("Backend: C#, ASP.NET Core, ASP.NET MVC, .NET Framework, .NET Web API, .NET 8 / .NET 10");
bullet("Database: Microsoft SQL Server, SQL, ADO.NET, Dapper");
bullet(
  "Other: Python, REST API Integration, SAP S/4HANA OData, SAP Business One, Quartz.NET, Serilog, Git and GitHub, CI/CD, Power BI Integration"
);

section("Selected Projects");
item("Indian Coast Guard Website", "Government website development and maintenance using .NET technologies.");
item("Tally Automation", "ASP.NET Core Web API, TallyPrime integration, Quartz.NET scheduling and Serilog logging.");
item("SAP S/4HANA Integration", "Enterprise OData integration, automated synchronisation and SQL Server data management.");
item("RRMotors Reports", "Modern reporting application using ASP.NET Core MVC, SQL Server and ADO.NET/Dapper.");
item("ERP and Business Applications", "Enterprise-oriented application development and database-driven solutions.");

section("Education");
item("Bachelor of Technology / Bachelor of Engineering - Computer Science", "LDC Group of Institute");

section("Details");
para("The editable source of truth for this document is src/lib/site-data.ts in the portfolio repository. Dates, links and achievements are intentionally left for the candidate to confirm.");
para("Portfolio: https://theprabhanshu-dev.github.io/prabhanshu-portfolio/  |  References available on request.");

const content = lines.join("");

const objects = [];
objects[1] = `<< /Type /Catalog /Pages 2 0 R >>`;
objects[2] = `<< /Type /Pages /Kids [3 0 R] /Count 1 >>`;
objects[3] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`;
objects[4] = `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}endstream`;
objects[5] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`;
objects[6] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`;

let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
const offsets = [];
for (let i = 1; i <= 6; i++) {
  offsets[i] = Buffer.byteLength(pdf, "latin1");
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefPos = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= 6; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

mkdirSync(resolve(__dirname, "..", "public"), { recursive: true });
writeFileSync(outPath, Buffer.from(pdf, "latin1"));
console.log(`Wrote ${outPath} (${Buffer.byteLength(pdf, "latin1")} bytes)`);