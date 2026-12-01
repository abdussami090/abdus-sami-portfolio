"""Create the concise, link-enabled, one-page internship resume."""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "Abdus_Sami_Bijapure_Resume.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
FONT_PAIRS = [
    (Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"), Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")),
    (Path("C:/Windows/Fonts/arial.ttf"), Path("C:/Windows/Fonts/arialbd.ttf")),
]
normal, bold = next(((normal, bold) for normal, bold in FONT_PAIRS if normal.is_file() and bold.is_file()), (None, None))
if normal is None:
    raise FileNotFoundError("Install DejaVu Sans or Arial to build the resume.")
pdfmetrics.registerFont(TTFont("R", str(normal)))
pdfmetrics.registerFont(TTFont("RB", str(bold)))
pdfmetrics.registerFontFamily("R", normal="R", bold="RB")

PAGE_W, PAGE_H = 595.28, 841.89
LEFT, RIGHT = 41, 554
WIDTH = RIGHT - LEFT
INK = colors.HexColor("#183047")
BODY = colors.HexColor("#293C4A")
MUTED = colors.HexColor("#526A7C")
LINK = colors.HexColor("#086781")
RULE = colors.HexColor("#CAD6DE")
LINKEDIN = "https://www.linkedin.com/in/abdus-sami-bijapure-9260b8324/"
GITHUB = "https://github.com/abdussami090"
CERTS = LINKEDIN + "details/certifications/"
EMAIL = "abdussamibijapure@gmail.com"

pdf = Canvas(str(OUTPUT), pagesize=(PAGE_W, PAGE_H), pageCompression=1)
pdf.setTitle("Abdus Sami Bijapure - Software Development Internship Resume")
pdf.setAuthor("Abdus Sami Bijapure")


def label(x, y, value, size=9, bold=False, color=BODY, href=None):
    font = "RB" if bold else "R"
    pdf.setFont(font, size)
    pdf.setFillColor(LINK if href else color)
    pdf.drawString(x, y, value)
    if href:
        width = pdfmetrics.stringWidth(value, font, size)
        pdf.setStrokeColor(LINK)
        pdf.setLineWidth(.5)
        pdf.line(x, y - 1.6, x + width, y - 1.6)
        pdf.linkURL(href, (x, y-3, x+width, y+size+2), relative=0)


def para(top, value, x=LEFT, width=WIDTH, size=8.5, leading=13):
    style = ParagraphStyle("p", fontName="R", fontSize=size, leading=leading, textColor=BODY)
    item = Paragraph(value, style)
    _, height = item.wrap(width, PAGE_H)
    item.drawOn(pdf, x, top - height)
    return top - height


def section(top, title):
    label(LEFT, top, title.upper(), 9.5, bold=True, color=INK)
    pdf.setStrokeColor(RULE)
    pdf.line(LEFT, top-7, RIGHT, top-7)
    return top - 19


def project(top, title, stack, contribution, href=None, status=None):
    label(LEFT, top, title, 9.05, bold=True, color=INK, href=href)
    stack_x = LEFT + pdfmetrics.stringWidth(title, "RB", 9.05) + 11
    label(stack_x, top, stack, 7.8, color=MUTED)
    if status:
        label(RIGHT - pdfmetrics.stringWidth(status, "R", 7.3), top,
              status, 7.3, color=MUTED)
    result = para(top-7, contribution, x=LEFT+12, width=WIDTH-12, size=8.25, leading=12.7)
    label(LEFT+2, top-19, "•", 9)
    return result - 10


# Applicant-provided contacts, each linked to its corresponding action.
label(LEFT, PAGE_H-56, "ABDUS SAMI BIJAPURE", 21, bold=True, color=INK)
label(LEFT, PAGE_H-76, "B.Tech Computer Science  |  Frontend, Web & Python Development", 8.9, color=MUTED)
label(LEFT, PAGE_H-96, "Solapur, Maharashtra", 8.5, color=MUTED)
label(LEFT, PAGE_H-114, EMAIL, 8.5, href=f"mailto:{EMAIL}")
label(401, PAGE_H-114, "GitHub", 8.5, href=GITHUB)
label(475, PAGE_H-114, "LinkedIn", 8.5, href=LINKEDIN)

y = section(PAGE_H-142, "Profile")
y = para(y,
    "Third-year B.Tech CSE student (CGPA <b>9.17/10</b>) with hands-on projects using "
    "<b>Flask, React, FastAPI, Java and MySQL</b>. Built a study-notes web app, a Python "
    "recommendation tool, and a team complaint-tracking system; currently developing a college "
    "placement platform. Seeking a frontend, web or Python development internship.",
    size=8.4, leading=13.1) - 16

y = section(y, "Technical skills")
for group, skills in [
    ("Languages", "Python, Java, C, JavaScript, SQL"),
    ("Frontend", "HTML, CSS, React, Vite, Tailwind CSS"),
    ("Backend", "Flask, FastAPI, Spring Framework, Hibernate ORM"),
    ("Databases & tools", "MySQL, SQLite, Git, GitHub, Maven, VS Code"),
]:
    y = para(y, f"<b>{group}:</b> {skills}", size=8.3, leading=12.7) - 2
y -= 12

y = section(y, "Projects")
y = project(y, "PlacementPilot", "React · FastAPI · SQLAlchemy",
    "Building student and placement-admin workflows for profiles, placement drives, "
    "eligibility rules and application tracking.",
    href="https://github.com/abdussami090/PlacementPilot-", status="In progress")
y = project(y, "Study Notes Generator", "Python · Flask · JavaScript",
    "Built Flask-based text processing that extracts summaries, keywords, key points "
    "and five fill-in-the-blank questions; added text upload, copy/download and theme switching.",
    href="https://github.com/abdussami090/Study-Notes-Generator")
y = project(y, "Smart Complaint Tracker", "Java · Swing · Spring · Hibernate · MySQL",
    "Co-developed a team desktop app with citizen/admin complaint workflows, BCrypt "
    "authentication and service-layer authorization.",
    href="https://github.com/abdussami090/Smart-Complaint-Tracker", status="Team project")
y = project(y, "Emotion-Based Quote Recommender", "Python · JSON · Matplotlib",
    "Created recommendations for five emotions, stored mood history in JSON and "
    "graphed weekly patterns using Matplotlib.",
    href="https://github.com/abdussami090/Emotion-Based_Quote_Recommendation_System")

y = section(y-2, "Education")
y = para(y, "<b>Walchand Institute of Technology, Solapur</b> — B.Tech CSE (2024–2028 expected); "
            "<b>CGPA: 9.17/10</b>", size=8.45) - 2
y = para(y, "<b>S.S.A. Urdu High School &amp; Junior College:</b> Class 12: 69.67% | "
            "Class 10: 90.40% | MHT-CET (PCM): 91.78 percentile", size=8.15) - 16

y = section(y, "Certifications")
label(LEFT, y, "Oracle OCI 2025 AI Foundations Associate", 8.15, href=CERTS)
label(306, y, "Google/Kaggle AI Agents (2025)", 8.05, href=CERTS)
y -= 16
label(LEFT, y, "J.P. Morgan / Forage Simulation (2025)", 8.15, href=CERTS)
label(306, y, "Infosys Springboard: C (2025)", 8.05, href=CERTS)
y -= 32

y = section(y, "Technical participation")
y = para(y,
    "WITchar '26 <b>Cool Code</b> participant; WITchar '25 <b>Idea Presentation &amp; "
    "Project Competition</b> participant; presented the <b>Plastoleum</b> team "
    "model at a science exhibition.", size=8.25, leading=12.9)

if y < 39:
    raise ValueError(f"Resume overflows A4: bottom text at {y:.1f}")
pdf.save()
print(f"Created {OUTPUT} / bottom={y:.1f}")
