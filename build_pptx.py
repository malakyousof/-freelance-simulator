"""Build Freelance Simulator presentation as a .pptx file."""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
import copy

# ── Colour palette (matches app CSS variables) ─────────────────────────────
BG       = RGBColor(0xF5, 0xF3, 0xF0)   # --bg-primary
WHITE    = RGBColor(0xFF, 0xFF, 0xFF)    # --bg-card
ACCENT   = RGBColor(0x8B, 0x7F, 0xC8)   # --accent-primary
ACCENT_D = RGBColor(0x7A, 0x6F, 0xB8)   # --accent-secondary
ACCENT_L = RGBColor(0xE8, 0xE4, 0xF3)   # --accent-light
TEXT1    = RGBColor(0x1A, 0x1A, 0x1A)   # --text-primary
TEXT2    = RGBColor(0x66, 0x66, 0x66)   # --text-secondary
TEXT3    = RGBColor(0x99, 0x99, 0x99)   # --text-tertiary
BORDER   = RGBColor(0xE0, 0xDD, 0xD8)   # --border-primary
SUCCESS  = RGBColor(0x4C, 0xAF, 0x50)
WARNING  = RGBColor(0xFF, 0x98, 0x00)
ERROR    = RGBColor(0xF4, 0x43, 0x36)
DARK     = RGBColor(0x2D, 0x2D, 0x3A)

# domain colours
DC = {
    'data':    RGBColor(0x3B, 0x82, 0xF6),
    'web':     RGBColor(0x10, 0xB9, 0x81),
    'design':  RGBColor(0xF5, 0x9E, 0x0B),
    'content': RGBColor(0x8B, 0x5C, 0xF6),
    'mobile':  RGBColor(0xEF, 0x44, 0x44),
}

# ── Slide dimensions: widescreen 16:9 ──────────────────────────────────────
W = Inches(13.33)
H = Inches(7.5)

prs = Presentation()
prs.slide_width  = W
prs.slide_height = H

BLANK = prs.slide_layouts[6]   # completely blank layout

# ── Helpers ────────────────────────────────────────────────────────────────

def slide():
    s = prs.slides.add_slide(BLANK)
    # background
    fill = s.background.fill
    fill.solid()
    fill.fore_color.rgb = BG
    return s

def box(s, x, y, w, h, fill_rgb=WHITE, border_rgb=BORDER, border_pt=0.75, radius=False):
    shape = s.shapes.add_shape(1, x, y, w, h)   # MSO_SHAPE_TYPE.RECTANGLE = 1
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_rgb
    shape.line.color.rgb = border_rgb
    shape.line.width = Pt(border_pt)
    return shape

def txt(s, text, x, y, w, h,
        size=18, bold=False, color=TEXT1, align=PP_ALIGN.LEFT,
        italic=False, wrap=True):
    tb = s.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = wrap
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    run.font.name = 'Calibri'
    return tb

def label(s, text, x, y, w):
    """Small uppercase section label in accent colour."""
    txt(s, text.upper(), x, y, w, Inches(0.3),
        size=9, bold=True, color=ACCENT, align=PP_ALIGN.CENTER)

def heading(s, text, x, y, w, size=36):
    txt(s, text, x, y, w, Inches(0.8),
        size=size, bold=True, color=TEXT1, align=PP_ALIGN.CENTER)

def divider_line(s, cx, y):
    """40-px wide accent rule centred at cx."""
    rule = s.shapes.add_shape(1, cx - Inches(0.3), y, Inches(0.6), Pt(3))
    rule.fill.solid()
    rule.fill.fore_color.rgb = ACCENT
    rule.line.fill.background()

def pill(s, text, x, y, color=ACCENT, bg=ACCENT_L):
    """Small pill / badge."""
    w = Inches(1.5)
    h = Inches(0.3)
    b = box(s, x, y, w, h, fill_rgb=bg, border_rgb=BORDER, border_pt=0.5)
    txt(s, text, x, y, w, h, size=9, color=color, align=PP_ALIGN.CENTER, bold=True)
    return w

def num_badge(s, num_str, x, y):
    """Square accent number badge."""
    size = Inches(0.4)
    b = box(s, x, y, size, size, fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0)
    txt(s, num_str, x, y, size, size, size=10, bold=True, color=ACCENT_D, align=PP_ALIGN.CENTER)

def card(s, x, y, w, h):
    return box(s, x, y, w, h, fill_rgb=WHITE, border_rgb=BORDER, border_pt=0.75)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 1 — TITLE
# ═══════════════════════════════════════════════════════════════════════════
s1 = slide()

# hero badge
badge_w = Inches(3.2)
badge_x = (W - badge_w) / 2
box(s1, badge_x, Inches(1.0), badge_w, Inches(0.4), fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
txt(s1, '🎓  HACKATHON PROJECT · 2026', badge_x, Inches(1.0), badge_w, Inches(0.4),
    size=9, bold=True, color=ACCENT_D, align=PP_ALIGN.CENTER)

# title
txt(s1, 'Freelance Simulator', Inches(1), Inches(1.7), Inches(11.33), Inches(1.4),
    size=54, bold=True, color=TEXT1, align=PP_ALIGN.CENTER)

# accent underline
divider_line(s1, W/2, Inches(3.25))

# subtitle
txt(s1, 'Practice real-world client communication and project delivery — without the consequences.',
    Inches(2.5), Inches(3.45), Inches(8.33), Inches(0.7),
    size=16, color=TEXT2, align=PP_ALIGN.CENTER)

# domain pills
domains = ['📊 Data Analytics','🌐 Web Dev','🎨 Design','✍️ Content','📱 Mobile']
pill_w = Inches(1.85)
gap    = Inches(0.2)
total  = len(domains) * pill_w + (len(domains)-1) * gap
sx     = (W - total) / 2
for i, d in enumerate(domains):
    px = sx + i * (pill_w + gap)
    b = box(s1, px, Inches(4.3), pill_w, Inches(0.4), fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
    txt(s1, d, px, Inches(4.3), pill_w, Inches(0.4), size=10, color=ACCENT_D, align=PP_ALIGN.CENTER, bold=True)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 2 — PROBLEM
# ═══════════════════════════════════════════════════════════════════════════
s2 = slide()
label(s2, 'The Problem', Inches(0), Inches(0.5), W)
heading(s2, 'Freelancing is hard to practice', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s2, W/2, Inches(1.75))

problems = [
    ('😰', 'No safe training ground',
     'Every real client interaction is high-stakes. A poor response costs you the contract — or your reputation.'),
    ('🤯', 'Nightmare clients exist',
     'Vague requirements, scope creep, unrealistic deadlines — you only learn to handle these by getting burned.'),
    ('📉', 'No feedback loop',
     'You rarely know WHY a client was unhappy. No score, no replay, no "what should I have said."'),
    ('🧩', 'Domain-specific gaps',
     'A data analyst faces very different client dynamics than a web developer or content writer.'),
]

cw = Inches(2.9); ch = Inches(3.6)
gap_c = Inches(0.35)
sx = (W - 2*cw - gap_c*3) / 2   # 4 cards in 2 rows — but let's do 2x2 grid

# 2 × 2 grid
positions = [
    (sx,           Inches(2.0)),
    (sx+cw+gap_c,  Inches(2.0)),
    (sx+2*(cw+gap_c), Inches(2.0)),
    (sx+3*(cw+gap_c), Inches(2.0)),
]
cw2 = Inches(2.9)
gap2 = Inches(0.28)
total_w = 4*cw2 + 3*gap2
sx2 = (W - total_w) / 2

for i, (icon, title, desc) in enumerate(problems):
    px = sx2 + i*(cw2+gap2)
    py = Inches(2.0)
    card(s2, px, py, cw2, ch)
    txt(s2, icon, px+Inches(0.15), py+Inches(0.18), cw2, Inches(0.5), size=24)
    txt(s2, title, px+Inches(0.15), py+Inches(0.72), cw2-Inches(0.3), Inches(0.55),
        size=12, bold=True, color=TEXT1)
    txt(s2, desc, px+Inches(0.15), py+Inches(1.3), cw2-Inches(0.3), Inches(2.1),
        size=10, color=TEXT2)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 3 — SOLUTION
# ═══════════════════════════════════════════════════════════════════════════
s3 = slide()
label(s3, 'The Solution', Inches(0), Inches(0.5), W)
heading(s3, 'An AI-powered practice arena', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s3, W/2, Inches(1.75))

feats = [
    ('01', 'Realistic Client Simulation',
     'An LLM plays your client — technical, non-technical, or nightmare — reacting dynamically to everything you say.'),
    ('02', 'Submit Real Deliverables',
     'Upload a CSV, Python script, or report. The AI client actually reads your work and responds to it.'),
    ('03', 'Scored Performance',
     'Receive a breakdown across Technical Understanding, Communication, Completeness, and Timeliness after each session.'),
]

left_x = Inches(0.6)
for i, (num, title, desc) in enumerate(feats):
    fy = Inches(2.1) + i * Inches(1.5)
    num_badge(s3, num, left_x, fy + Inches(0.05))
    txt(s3, title, left_x + Inches(0.55), fy, Inches(5.2), Inches(0.4),
        size=13, bold=True, color=TEXT1)
    txt(s3, desc, left_x + Inches(0.55), fy + Inches(0.4), Inches(5.2), Inches(0.85),
        size=10, color=TEXT2)

# right: chat mockup card
mx = Inches(7.2); my = Inches(1.9); mw = Inches(5.5); mh = Inches(4.8)
card(s3, mx, my, mw, mh)

# window dots
for i, c_ in enumerate([ERROR, WARNING, SUCCESS]):
    dot = s3.shapes.add_shape(9, mx+Inches(0.2)+i*Inches(0.22), my+Inches(0.2), Inches(0.12), Inches(0.12))
    dot.fill.solid(); dot.fill.fore_color.rgb = c_; dot.line.fill.background()

# brief row
bx = mx+Inches(0.15); bw = mw-Inches(0.3)
box(s3, bx, my+Inches(0.55), bw, Inches(0.55), fill_rgb=ACCENT_L, border_rgb=ACCENT, border_pt=0.75)
txt(s3, '📊  Customer Churn Analysis', bx+Inches(0.1), my+Inches(0.55), bw, Inches(0.35), size=10, bold=True)
txt(s3, 'Titanic Data · 3-5 days', bx+Inches(0.1), my+Inches(0.88), bw, Inches(0.22), size=8, color=TEXT2)

# client message
box(s3, bx, my+Inches(1.25), bw, Inches(0.65), fill_rgb=WHITE, border_rgb=BORDER, border_pt=0.5)
txt(s3, '👤  Hi! Can you walk me through how you\'ll approach this?',
    bx+Inches(0.1), my+Inches(1.25), bw-Inches(0.2), Inches(0.65), size=10, color=TEXT1)

# user reply
box(s3, bx, my+Inches(2.1), bw, Inches(0.75), fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
txt(s3, '🧑‍💻  Sure — I\'ll start with EDA, then build a logistic\nregression model to identify key churn factors.',
    bx+Inches(0.1), my+Inches(2.1), bw-Inches(0.2), Inches(0.75), size=10, color=TEXT1)

# turn badge
box(s3, bx, my+Inches(3.05), Inches(1.2), Inches(0.32), fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
txt(s3, 'Turn 3 of 10', bx, my+Inches(3.05), Inches(1.2), Inches(0.32),
    size=8, color=ACCENT_D, align=PP_ALIGN.CENTER, bold=True)
box(s3, bx+Inches(1.35), my+Inches(3.05), Inches(1.3), Inches(0.32), fill_rgb=WHITE, border_rgb=BORDER, border_pt=0.5)
txt(s3, '📎 Attach work', bx+Inches(1.35), my+Inches(3.05), Inches(1.3), Inches(0.32),
    size=8, color=TEXT2, align=PP_ALIGN.CENTER)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 4 — HOW IT WORKS
# ═══════════════════════════════════════════════════════════════════════════
s4 = slide()
label(s4, 'How It Works', Inches(0), Inches(0.5), W)
heading(s4, 'Five steps to a full simulation', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s4, W/2, Inches(1.75))

steps = [
    ('1', 'Pick Domain',   'Choose data analytics, web dev, design, content writing, or mobile.'),
    ('2', 'Configure',     'Set mode (freelancer / job), client type, difficulty, and dataset source.'),
    ('3', 'Get Brief',     'AI generates a realistic project brief with deliverables and timeline.'),
    ('4', 'Converse',      'Chat for up to 10 turns. Upload your actual work for the client to review.'),
    ('5', 'Get Scored',    'Receive a 4-dimension score and constructive feedback on every session.'),
]

sw = Inches(2.2); sh = Inches(2.5); gap_s = Inches(0.2)
total_s = len(steps)*sw + (len(steps)-1)*gap_s
sx = (W - total_s) / 2

for i, (num, title, desc) in enumerate(steps):
    px = sx + i*(sw+gap_s)
    py = Inches(2.1)
    card(s4, px, py, sw, sh)
    # circle
    circle = s4.shapes.add_shape(9, px+sw/2-Inches(0.3), py+Inches(0.15), Inches(0.6), Inches(0.6))
    circle.fill.solid(); circle.fill.fore_color.rgb = ACCENT_L
    circle.line.color.rgb = ACCENT; circle.line.width = Pt(1.5)
    txt(s4, num, px+sw/2-Inches(0.3), py+Inches(0.15), Inches(0.6), Inches(0.6),
        size=14, bold=True, color=ACCENT_D, align=PP_ALIGN.CENTER)
    txt(s4, title, px+Inches(0.1), py+Inches(0.9), sw-Inches(0.2), Inches(0.45),
        size=11, bold=True, color=TEXT1, align=PP_ALIGN.CENTER)
    txt(s4, desc, px+Inches(0.1), py+Inches(1.35), sw-Inches(0.2), Inches(1.0),
        size=9, color=TEXT2, align=PP_ALIGN.CENTER)

# feature pills row
feat_pills = [
    '💾 Session persistence', '🔁 Resume last session', '📎 File upload & review',
    '⏰ Turn nudges at turn 7', '🚫 Rudeness detection', '✅ Delivery detection',
]
pw = Inches(1.9); ph = Inches(0.32); pgap = Inches(0.15)
total_pw = 3*pw + 2*pgap
psx = (W - total_pw) / 2
for i, fp in enumerate(feat_pills):
    col = i % 3
    row = i // 3
    fpx = psx + col*(pw+pgap)
    fpy = Inches(4.9) + row*Inches(0.42)
    b = box(s4, fpx, fpy, pw, ph, fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
    txt(s4, fp, fpx, fpy, pw, ph, size=9, color=ACCENT_D, align=PP_ALIGN.CENTER, bold=True)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 5 — DOMAINS
# ═══════════════════════════════════════════════════════════════════════════
s5 = slide()
label(s5, 'Practice Domains', Inches(0), Inches(0.5), W)
heading(s5, 'One simulator, five fields', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s5, W/2, Inches(1.75))

domain_rows = [
    ('📊', 'Data Analytics',      'Real datasets (Titanic, COVID, Airbnb NYC …) · EDA · insights reports', DC['data'],    ['Python','SQL','Tableau']),
    ('🌐', 'Web Development',     'Full-stack client briefs · feature requests · deployment deliverables',  DC['web'],     ['React','Node','APIs']),
    ('🎨', 'Graphic Design',      'Brand kits · UI mockups · logo and social asset briefs',                DC['design'],  ['Figma','Branding','UI/UX']),
    ('✍️', 'Content Writing',     'SEO articles · copy · documentation for clients across industries',      DC['content'], ['SEO','Copywriting','Blogs']),
    ('📱', 'Mobile Development',  'iOS / Android specs · feature lists · App Store deliverables',           DC['mobile'],  ['React Native','Swift','Kotlin']),
]

dw = Inches(11.0); dh = Inches(0.72); dgap = Inches(0.18)
dx = (W - dw) / 2

for i, (icon, name, desc, color, tags) in enumerate(domain_rows):
    dy = Inches(1.95) + i*(dh+dgap)
    c = card(s5, dx, dy, dw, dh)
    # left accent bar
    bar = s5.shapes.add_shape(1, dx, dy, Inches(0.06), dh)
    bar.fill.solid(); bar.fill.fore_color.rgb = color; bar.line.fill.background()

    txt(s5, icon, dx+Inches(0.2), dy+Inches(0.1), Inches(0.5), dh-Inches(0.2), size=20)
    txt(s5, name, dx+Inches(0.85), dy+Inches(0.07), Inches(3.0), Inches(0.38),
        size=12, bold=True, color=TEXT1)
    txt(s5, desc, dx+Inches(0.85), dy+Inches(0.42), Inches(5.5), Inches(0.28),
        size=9, color=TEXT2)
    # tag pills
    tw = Inches(0.85); tgap = Inches(0.1)
    tx_start = dx + Inches(6.7)
    for j, tag in enumerate(tags):
        tpx = tx_start + j*(tw+tgap)
        box(s5, tpx, dy+Inches(0.2), tw, Inches(0.32), fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
        txt(s5, tag, tpx, dy+Inches(0.2), tw, Inches(0.32), size=8, color=ACCENT_D, align=PP_ALIGN.CENTER, bold=True)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 6 — TECH STACK
# ═══════════════════════════════════════════════════════════════════════════
s6 = slide()
label(s6, 'Tech Stack', Inches(0), Inches(0.5), W)
heading(s6, 'Built for speed and reliability', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s6, W/2, Inches(1.75))

tech_sections = [
    ('Frontend', [
        ('React + Vite', 'SPA'),
        ('CSS Variables', 'design tokens'),
        ('Axios', '90 s timeout'),
        ('localStorage', 'session persistence'),
        ('FileReader API', 'file upload'),
    ]),
    ('Backend', [
        ('FastAPI', 'Python 3.12'),
        ('Groq  ★ primary', '6 k RPD free'),
        ('Gemini 1.5 Flash', 'fallback'),
        ('Pydantic v2', 'validation'),
        ('python-dotenv', 'env config'),
    ]),
    ('LLM Fallback Chain', [
        ('Groq llama-3.3-70b', ''),
        ('Groq llama-3.1-8b', ''),
        ('Gemini 1.5-flash', ''),
        ('Gemini 1.5-flash-8b', ''),
        ('Gemini 2.0-flash', ''),
    ]),
    ('Key Features', [
        ('Structured JSON responses', ''),
        ('Delivery & rudeness detection', ''),
        ('8 k char attachment cap', ''),
        ('Domain-specific prompts', ''),
        ('4-dimension scoring', ''),
    ]),
]

tw_ = Inches(2.9); th_ = Inches(3.5); tgap_ = Inches(0.3)
total_tw = 4*tw_ + 3*tgap_
tsx = (W - total_tw) / 2

for col, (title, items) in enumerate(tech_sections):
    cx = tsx + col*(tw_+tgap_)
    cy = Inches(2.0)
    card(s6, cx, cy, tw_, th_)
    txt(s6, title.upper(), cx+Inches(0.15), cy+Inches(0.18), tw_-Inches(0.3), Inches(0.3),
        size=8, bold=True, color=TEXT3)
    for row, (name, note) in enumerate(items):
        iy = cy + Inches(0.65) + row*Inches(0.5)
        # dot
        dot = s6.shapes.add_shape(9, cx+Inches(0.18), iy+Inches(0.1), Inches(0.12), Inches(0.12))
        dot.fill.solid()
        dot.fill.fore_color.rgb = SUCCESS if row == 0 and col == 2 else (WARNING if row == 1 and col == 2 else ACCENT)
        dot.line.fill.background()
        txt(s6, name, cx+Inches(0.4), iy, tw_-Inches(0.55), Inches(0.38), size=10, color=TEXT1)
        if note:
            txt(s6, note, cx+tw_-Inches(1.3), iy, Inches(1.2), Inches(0.38),
                size=8, color=TEXT3, align=PP_ALIGN.RIGHT)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 7 — USER JOURNEY
# ═══════════════════════════════════════════════════════════════════════════
s7 = slide()
label(s7, 'User Journey', Inches(0), Inches(0.5), W)
heading(s7, 'From zero to feedback in minutes', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s7, W/2, Inches(1.75))

flow = [
    ('01', 'Domain Screen',
     'Pick your practice field. Resume a saved session with project title and description shown at a glance.'),
    ('02', 'Setup Screen',
     'Choose freelancer or job mode, client type, difficulty, and dataset source (link / generate / own CSV).'),
    ('03', 'Chat Screen',
     'Up to 10 turns of live conversation. Attach your work file — the AI client reads and reacts to it.'),
    ('04', 'Score Screen',
     'Score out of 100, letter grade, and per-category feedback across Technical, Communication, Completeness, Timeliness.'),
]

fw = Inches(2.7); fh = Inches(2.5); fgap = Inches(0.3)
total_fw = 4*fw + 3*fgap
fsx = (W - total_fw) / 2

for i, (num, title, desc) in enumerate(flow):
    fx = fsx + i*(fw+fgap)
    fy = Inches(2.1)
    card(s7, fx, fy, fw, fh)
    # num badge
    b = s7.shapes.add_shape(1, fx+Inches(0.15), fy+Inches(0.15), Inches(0.42), Inches(0.38))
    b.fill.solid(); b.fill.fore_color.rgb = ACCENT_L; b.line.fill.background()
    txt(s7, num, fx+Inches(0.15), fy+Inches(0.15), Inches(0.42), Inches(0.38),
        size=9, bold=True, color=ACCENT_D, align=PP_ALIGN.CENTER)
    txt(s7, title, fx+Inches(0.15), fy+Inches(0.65), fw-Inches(0.3), Inches(0.4),
        size=12, bold=True, color=TEXT1)
    txt(s7, desc, fx+Inches(0.15), fy+Inches(1.1), fw-Inches(0.3), Inches(1.25),
        size=9.5, color=TEXT2)
    # arrow between cards
    if i < 3:
        ax = fx + fw + fgap/2 - Inches(0.1)
        txt(s7, '›', ax, fy+fh/2-Inches(0.2), Inches(0.2), Inches(0.4),
            size=18, color=ACCENT, align=PP_ALIGN.CENTER)

# end condition cards
end_items = [
    ('✅', 'Delivery detected → auto end + score', SUCCESS),
    ('🚫', 'Rude response → session ends early',  ERROR),
    ('⏰', 'Turn 10 → deadline expired scoring',  WARNING),
]
ew = Inches(3.4); eh = Inches(0.48); egap = Inches(0.25)
total_ew = 3*ew + 2*egap
esx = (W - total_ew) / 2
for i, (icon, text, color) in enumerate(end_items):
    ex = esx + i*(ew+egap)
    ey = Inches(5.0)
    card(s7, ex, ey, ew, eh)
    txt(s7, icon + '  ' + text, ex+Inches(0.15), ey, ew-Inches(0.3), eh,
        size=9.5, color=TEXT1)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 8 — USER SYSTEM
# ═══════════════════════════════════════════════════════════════════════════
s8 = slide()
label(s8, 'User System', Inches(0), Inches(0.5), W)
heading(s8, 'Identity, history & growth tracking', Inches(1), Inches(0.85), Inches(11.33))
divider_line(s8, W/2, Inches(1.75))

# LEFT — login mockup
lx = Inches(0.7); ly = Inches(2.0); lw = Inches(3.5); lh = Inches(4.2)
card(s8, lx, ly, lw, lh)
txt(s8, 'LOGIN SCREEN', lx, ly+Inches(0.15), lw, Inches(0.3),
    size=8, bold=True, color=TEXT3, align=PP_ALIGN.CENTER)
txt(s8, 'Welcome', lx, ly+Inches(0.6), lw, Inches(0.55),
    size=22, bold=True, color=TEXT1, align=PP_ALIGN.CENTER)
txt(s8, 'Enter your name to start practicing', lx+Inches(0.2), ly+Inches(1.2), lw-Inches(0.4), Inches(0.4),
    size=10, color=TEXT2, align=PP_ALIGN.CENTER)
# input field
box(s8, lx+Inches(0.3), ly+Inches(1.75), lw-Inches(0.6), Inches(0.48),
    fill_rgb=BG, border_rgb=ACCENT, border_pt=1.0)
txt(s8, 'Your name', lx+Inches(0.4), ly+Inches(1.75), lw-Inches(0.6), Inches(0.48),
    size=10, color=TEXT3)
# button
b = box(s8, lx+Inches(0.3), ly+Inches(2.45), lw-Inches(0.6), Inches(0.48), fill_rgb=ACCENT, border_rgb=ACCENT)
txt(s8, 'Continue', lx+Inches(0.3), ly+Inches(2.45), lw-Inches(0.6), Inches(0.48),
    size=11, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
txt(s8, 'Progress saved locally on this device', lx+Inches(0.2), ly+Inches(3.2), lw-Inches(0.4), Inches(0.35),
    size=8.5, color=TEXT3, align=PP_ALIGN.CENTER)

# arrow
txt(s8, '›', Inches(4.35), Inches(4.0), Inches(0.4), Inches(0.5),
    size=22, color=ACCENT, align=PP_ALIGN.CENTER)

# RIGHT — analytics mockup
rx = Inches(4.9); ry = Inches(1.95); rw = Inches(7.7); rh = Inches(4.85)
card(s8, rx, ry, rw, rh)
txt(s8, 'ANALYTICS MODAL', rx, ry+Inches(0.12), rw, Inches(0.28),
    size=8, bold=True, color=TEXT3, align=PP_ALIGN.CENTER)
txt(s8, 'Your Progress', rx+Inches(0.25), ry+Inches(0.5), rw/2, Inches(0.42),
    size=16, bold=True, color=TEXT1)
txt(s8, 'malak', rx+Inches(0.25), ry+Inches(0.95), rw/2, Inches(0.32),
    size=10, color=TEXT2)

# stat cards
for i, (val, lbl) in enumerate([('7', 'Sessions Completed'), ('74%', 'Average Score')]):
    scx = rx+Inches(0.25) + i*Inches(1.85)
    box(s8, scx, ry+Inches(1.4), Inches(1.65), Inches(0.95),
        fill_rgb=ACCENT_L, border_rgb=ACCENT, border_pt=0.75)
    txt(s8, val, scx, ry+Inches(1.42), Inches(1.65), Inches(0.55),
        size=22, bold=True, color=ACCENT, align=PP_ALIGN.CENTER)
    txt(s8, lbl, scx, ry+Inches(1.97), Inches(1.65), Inches(0.3),
        size=7.5, color=TEXT2, align=PP_ALIGN.CENTER)

# performance bars
txt(s8, 'Performance Breakdown', rx+Inches(0.25), ry+Inches(2.55), rw-Inches(0.5), Inches(0.35),
    size=11, bold=True, color=TEXT1)

bars_data = [('Technical Skills', 78), ('Communication', 82), ('Completeness', 65), ('Timeliness', 71)]
bar_total_w = Inches(4.5)
for i, (name, pct) in enumerate(bars_data):
    by = ry + Inches(3.05) + i*Inches(0.42)
    txt(s8, name, rx+Inches(0.25), by, Inches(1.7), Inches(0.3), size=9, color=TEXT2)
    txt(s8, f'{pct}%', rx+Inches(5.5), by, Inches(0.55), Inches(0.3),
        size=9, bold=True, color=ACCENT, align=PP_ALIGN.RIGHT)
    # track
    box(s8, rx+Inches(1.95), by+Inches(0.08), bar_total_w, Inches(0.16),
        fill_rgb=ACCENT_L, border_rgb=ACCENT_L, border_pt=0)
    # fill
    fill_w = int(bar_total_w * pct / 100)
    fb = s8.shapes.add_shape(1, rx+Inches(1.95), by+Inches(0.08), fill_w, Inches(0.16))
    fb.fill.solid(); fb.fill.fore_color.rgb = ACCENT; fb.line.fill.background()

# strength / improvement tags
for i, (tag, color, bg) in enumerate([
    ('✓ Communication', SUCCESS, RGBColor(0xE8,0xF5,0xE9)),
    ('↑ Completeness',  WARNING, RGBColor(0xFF,0xF3,0xE0)),
]):
    tpx = rx + Inches(0.25) + i*Inches(1.9)
    box(s8, tpx, ry+Inches(4.35), Inches(1.7), Inches(0.32), fill_rgb=bg, border_rgb=color, border_pt=0.75)
    txt(s8, tag, tpx, ry+Inches(4.35), Inches(1.7), Inches(0.32),
        size=9, bold=True, color=color, align=PP_ALIGN.CENTER)


# ═══════════════════════════════════════════════════════════════════════════
# SLIDE 9 — CLOSING
# ═══════════════════════════════════════════════════════════════════════════
s9 = slide()
label(s9, 'Thank you', Inches(0), Inches(0.8), W)

# central card
cw9 = Inches(8.0); ch9 = Inches(5.2)
cx9 = (W - cw9) / 2; cy9 = Inches(1.2)
card(s9, cx9, cy9, cw9, ch9)

txt(s9, '💼', cx9, cy9+Inches(0.3), cw9, Inches(0.9), size=40, align=PP_ALIGN.CENTER)
txt(s9, 'Freelance Simulator', cx9, cy9+Inches(1.2), cw9, Inches(0.7),
    size=32, bold=True, color=TEXT1, align=PP_ALIGN.CENTER)
txt(s9,
    'A risk-free arena to practice client communication, project delivery,\n'
    'and professional resilience — across any domain.',
    cx9+Inches(0.5), cy9+Inches(1.95), cw9-Inches(1.0), Inches(0.75),
    size=12, color=TEXT2, align=PP_ALIGN.CENTER)

# divider
div = s9.shapes.add_shape(1, cx9+Inches(3.4), cy9+Inches(2.85), Inches(1.2), Pt(2))
div.fill.solid(); div.fill.fore_color.rgb = BORDER; div.line.fill.background()

# closing pills
closing_pills = [
    'React + FastAPI', 'Groq + Gemini', '5 domains', '3 difficulty tiers',
    'Real dataset links', 'File delivery', 'Login + user identity', 'Progress analytics',
]
cpw = Inches(1.55); cph = Inches(0.32); cpgap = Inches(0.12)
total_cpw = 4*cpw + 3*cpgap
cpsx = (W - total_cpw) / 2
for i, p in enumerate(closing_pills):
    col = i % 4
    row = i // 4
    cpx = cpsx + col*(cpw+cpgap)
    cpy = cy9 + Inches(3.05) + row*Inches(0.45)
    box(s9, cpx, cpy, cpw, cph, fill_rgb=ACCENT_L, border_rgb=BORDER, border_pt=0.5)
    txt(s9, p, cpx, cpy, cpw, cph, size=8, color=ACCENT_D, align=PP_ALIGN.CENTER, bold=True)

txt(s9, 'localhost:5174  ·  localhost:8000', cx9, cy9+ch9-Inches(0.45), cw9, Inches(0.32),
    size=9, color=TEXT3, align=PP_ALIGN.CENTER)

# ── Save ───────────────────────────────────────────────────────────────────
out = r'C:\Users\malak\Desktop\freelance-simulator\Freelance_Simulator_Presentation.pptx'
prs.save(out)
print(f'Saved: {out}')
