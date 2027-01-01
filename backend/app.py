"""
YEN NEETHI 2K2VII - Registration backend (Flask + MySQL)

Run:   python app.py
Needs: pip install flask flask-cors mysql-connector-python

On start it AUTOMATICALLY creates the database `yen_neethi` and 3 tables:
  1. teams            -> team_id, college_name, registration_type, overall_eligible
  2. student_details  -> team_id, team_leader_name, event_name, student_name, phone, email
  3. payments         -> team_id, screenshot, no_of_events, no_of_students, total_amount, payment_status
team_id is the key that connects all three tables.
Open phpMyAdmin (XAMPP/WAMP) -> database `yen_neethi` to see the data.
"""
import os
import re
import csv
import io
import json
import random
import string
import sqlite3
import threading
import time
from flask import Flask, request, jsonify, send_from_directory, Response
from flask_cors import CORS
from werkzeug.utils import secure_filename
import mysql.connector
from mysql.connector import Error

# ------------------------- CONFIG (edit if needed) -------------------------
DB_CONFIG = {
    "host": "localhost",
    "port": 3306,
    "user": "root",        # XAMPP / WAMP default
    "password": "",        # XAMPP default is empty
    "connection_timeout": 3,
}
DB_NAME = "yen_neethi"
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")
CORE_NEED = 5              # events needed from core track for Overall title
GENERAL_NEED = 3           # general events needed for Overall title
ENFORCE_ONE_TEAM_PER_EVENT = True   # same college cannot register same event twice
ALLOWED_EXT = {"png", "jpg", "jpeg", "webp", "gif"}
# ---------------------------------------------------------------------------

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024
CORS(app)
os.makedirs(UPLOAD_DIR, exist_ok=True)

PHONE_RE = re.compile(r"^[6-9]\d{9}$")
MAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


# ------------------------- DATABASE LAYER (MySQL + SQLite fallback) -------------------------
# If MySQL (XAMPP/WAMP) is available it is used exactly as before. If MySQL is not
# running, the backend automatically falls back to a local SQLite file
# (backend/yen_neethi.db) so registrations and the admin portal still work.
SQLITE_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "yen_neethi.db")


class _SqliteCursor:
    """Minimal mysql-connector-like cursor over sqlite3 (translates %s -> ? etc.)."""

    def __init__(self, conn, dictionary=False):
        self._conn = conn
        self._cur = conn._raw.cursor()
        self._dict = dictionary
        self._preset = None

    def _translate(self, sql):
        if "GET_LOCK" in sql.upper():
            self._preset = [(1,)]
            return None
        self._preset = None
        sql = sql.replace("CAST(SUBSTRING(team_id, 6) AS UNSIGNED)", "CAST(substr(team_id, 6) AS INTEGER)")
        sql = sql.replace("NOW()", "CURRENT_TIMESTAMP")
        return sql.replace("%s", "?")

    def execute(self, sql, params=None):
        t = self._translate(sql)
        if t is None:
            return
        self._cur.execute(t, params or ())

    def executemany(self, sql, seq):
        t = self._translate(sql)
        if t is None:
            return
        self._cur.executemany(t, seq)

    def _convert(self, row):
        if row is None or not self._dict:
            return row
        cols = [d[0] for d in self._cur.description]
        return dict(zip(cols, row))

    def fetchone(self):
        if self._preset is not None:
            row = self._preset.pop(0) if self._preset else None
            return self._convert(row) if self._dict else row
        return self._convert(self._cur.fetchone())

    def fetchall(self):
        if self._preset is not None:
            rows = self._preset
            self._preset = None
            return [self._convert(r) for r in rows]
        return [self._convert(r) for r in self._cur.fetchall()]

    def close(self):
        self._cur.close()


class _SqliteConn:
    def __init__(self, path):
        self._raw = sqlite3.connect(path, check_same_thread=False)
        self._raw.create_function(
            "REGEXP", 2,
            lambda pat, val: 1 if (val is not None and re.search(pat, str(val))) else 0)
        self._closed = False

    def cursor(self, dictionary=False):
        return _SqliteCursor(self, dictionary)

    def commit(self):
        self._raw.commit()

    def rollback(self):
        try:
            self._raw.rollback()
        except Exception:
            pass

    def close(self):
        self._closed = True
        try:
            self._raw.close()
        except Exception:
            pass

    def is_connected(self):
        return not self._closed


_DB_MODE = None
_DB_LOCK = threading.Lock()


def _detect_db_mode():
    global _DB_MODE
    if _DB_MODE:
        return _DB_MODE
    with _DB_LOCK:
        if _DB_MODE:
            return _DB_MODE
        try:
            probe = mysql.connector.connect(**DB_CONFIG)
            probe.close()
            _DB_MODE = "mysql"
            print("[OK] Using MySQL database.")
        except Error:
            _DB_MODE = "sqlite"
            print("[WARN] MySQL not available - using SQLite fallback:", SQLITE_FILE)
    return _DB_MODE


def _init_sqlite():
    conn = _SqliteConn(SQLITE_FILE)
    try:
        cur = conn.cursor()
        cur.execute("""CREATE TABLE IF NOT EXISTS teams (
            team_id TEXT NOT NULL PRIMARY KEY,
            college_name TEXT NOT NULL,
            registration_type TEXT NOT NULL,
            overall_eligible TEXT NOT NULL,
            leader_phone TEXT,
            team_email TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)""")
        cur.execute("""CREATE TABLE IF NOT EXISTS student_details (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            team_id TEXT NOT NULL REFERENCES teams(team_id) ON DELETE CASCADE,
            team_leader_name TEXT NOT NULL,
            event_name TEXT NOT NULL,
            student_name TEXT NOT NULL,
            phone_number TEXT NOT NULL,
            email_id TEXT NOT NULL)""")
        cur.execute("""CREATE TABLE IF NOT EXISTS payments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            team_id TEXT NOT NULL UNIQUE REFERENCES teams(team_id) ON DELETE CASCADE,
            payment_screenshot TEXT,
            utr_number TEXT,
            no_of_events INTEGER NOT NULL,
            no_of_students INTEGER NOT NULL,
            total_amount INTEGER NOT NULL,
            payment_status TEXT NOT NULL DEFAULT 'Not Paid',
            paid_at TIMESTAMP NULL)""")
        cur.execute("PRAGMA table_info(payments)")
        if "utr_number" not in [r[1] for r in cur.fetchall()]:
            cur.execute("ALTER TABLE payments ADD COLUMN utr_number TEXT")
        conn.commit()
        cur.close()
    finally:
        conn.close()


def get_conn():
    if _detect_db_mode() == "mysql":
        return mysql.connector.connect(database=DB_NAME, **DB_CONFIG)
    return _SqliteConn(SQLITE_FILE)


def init_db():
    """Create the database and the 3 tables if they don't exist. Never raises:
    falls back to SQLite when MySQL is not running."""
    if _detect_db_mode() == "sqlite":
        _init_sqlite()
        print("[OK] SQLite database ready (fallback).")
        return
    try:
        _init_mysql()
    except Error as err:
        print("[WARN] MySQL init failed, switching to SQLite:", err)
        globals()["_DB_MODE"] = "sqlite"
        _init_sqlite()
        print("[OK] SQLite database ready (fallback).")


def _init_mysql():
    conn = mysql.connector.connect(**DB_CONFIG)
    cur = conn.cursor()
    cur.execute(f"CREATE DATABASE IF NOT EXISTS `{DB_NAME}` CHARACTER SET utf8mb4")
    cur.execute(f"USE `{DB_NAME}`")

    # TABLE 1 - teams
    cur.execute("""
        CREATE TABLE IF NOT EXISTS teams (
            team_id           VARCHAR(20)  NOT NULL PRIMARY KEY,
            college_name      VARCHAR(200) NOT NULL,
            registration_type ENUM('Group','Individual') NOT NULL,
            overall_eligible  ENUM('Eligible','Not Eligible') NOT NULL,
            leader_phone      VARCHAR(15),
            team_email        VARCHAR(150),
            created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB
    """)

    # TABLE 2 - student_details (one row per student per event)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS student_details (
            id               INT AUTO_INCREMENT PRIMARY KEY,
            team_id          VARCHAR(20)  NOT NULL,
            team_leader_name VARCHAR(120) NOT NULL,
            event_name       VARCHAR(150) NOT NULL,
            student_name     VARCHAR(120) NOT NULL,
            phone_number     VARCHAR(15)  NOT NULL,
            email_id         VARCHAR(150) NOT NULL,
            FOREIGN KEY (team_id) REFERENCES teams(team_id) ON DELETE CASCADE
        ) ENGINE=InnoDB
    """)

    # TABLE 3 - payments
    cur.execute("""
        CREATE TABLE IF NOT EXISTS payments (
            id                 INT AUTO_INCREMENT PRIMARY KEY,
            team_id            VARCHAR(20) NOT NULL UNIQUE,
            payment_screenshot VARCHAR(255),
            utr_number         VARCHAR(30),
            no_of_events       INT NOT NULL,
            no_of_students     INT NOT NULL,
            total_amount       INT NOT NULL,
            payment_status     ENUM('Paid','Not Paid') NOT NULL DEFAULT 'Not Paid',
            paid_at            TIMESTAMP NULL,
            FOREIGN KEY (team_id) REFERENCES teams(team_id) ON DELETE CASCADE
        ) ENGINE=InnoDB
    """)
    # migration for older databases: add utr_number column if missing
    try:
        cur.execute("ALTER TABLE payments ADD COLUMN utr_number VARCHAR(30)")
    except Error:
        pass
    conn.commit()
    cur.close()
    conn.close()
    print(f"[OK] Database '{DB_NAME}' and tables are ready.")





def new_team_id(cur):
    """Next sequential ID: YN27-001, YN27-002, ... (continues from the last one in the table)."""
    cur.execute("SELECT GET_LOCK('yn_team_id', 10)")   # stops two people getting the same number
    cur.fetchone()
    cur.execute(
        "SELECT COALESCE(MAX(CAST(SUBSTRING(team_id, 6) AS UNSIGNED)), 0) "
        "FROM teams WHERE team_id REGEXP '^YN27-[0-9]+$'"
    )
    last = cur.fetchone()[0]
    return f"YN27-{int(last) + 1:03d}"


def fail(msg, code=400):
    return jsonify({"ok": False, "error": msg}), code


# ------------------------- ADMIN + SITE CONTENT -------------------------
# Single-page admin dashboard (admin.html) has 2 sections:
#   WEBSITE   -> edit events, rules, phones, texts, fee, images (QR etc.)
#   RESPONSES -> view the 3 tables + per-event / per-college summaries + CSV export
ADMIN_PASSWORD = os.environ.get("YN_ADMIN_PASSWORD", "admin123")
BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(BACKEND_DIR)
CONTENT_FILE = os.path.join(BACKEND_DIR, "site_content.json")
EVENTS_DATA_JS = os.path.join(REPO_ROOT, "js", "main.js")  # events-data section lives at the top of the single JS bundle
IMAGE_EXT = {"png", "jpg", "jpeg", "webp", "gif", "svg", "avif"}
# admin image slot -> repo-relative file (extension follows the uploaded file)
IMAGE_SLOTS = {
    "paymentQr": "assets/images/payment-qr",
    "ynLogo": "assets/images/yn-logo",
    "yenepoyaLogo": "assets/images/yenepoya-logo",
    "yenepoyaLogoV": "assets/images/yenepoya_logo_V",
    "brochure": "assets/documents/fest-brochure",
}

DEFAULT_CONTENT = {
    "settings": {
        "fee": 150,
        "date": "28 Jan 2027 · Time TBA",
        "heroN": "BIZ BYTE",
        "heroT": "WHERE BUSINESS MEETS TECHNOLOGY",
        "championCore": 5,
        "championGeneral": 3,
        "maxPeople": 12,
        "organiserEmail": "yenneethi@yenepoya.edu.in",
    },
    "contacts": [
        {"n": "EVENT COORDINATOR", "p": "+91 00000 00000"},
        {"n": "STUDENT COORDINATOR", "p": "+91 00000 00000"},
    ],
    "texts": {
        "registrationLead": "Register as an <b>Individual</b> for a single event, or as a <b>Group</b> chasing the Overall title. Individual entry is any <b>one</b> event with the team size that event needs. Group entry means <b>one</b> core track — Management or Technical, never both — General events are open to everyone. For the <b>Overall title</b>: <b>5 events</b> from your core track plus <b>3 General events</b> are mandatory, and only one team per event is allowed. Entry is ₹<span id=\"feeTxt\"></span> per person.",
        "registrationRules": [
            ["INDIVIDUAL", "one event only. Pick any single event; bring the team size that event needs."],
            ["GROUP (OVERALL)", "one team chasing the Overall title. Management and Technical are two different tracks and cannot be mixed. General events are common to both tracks."],
            ["OVERALL TITLE", "5 events from your core track (Management or Technical) plus 3 General events are mandatory to qualify."],
            ["ONE TEAM PER EVENT", "a team registers only one squad for an event; multiple teams for the same event are not allowed."],
        ],
        "footerTagline": "Play fair. Give everything. Leave your mark.",
        "footerUniAbout": "Yenepoya (Deemed to be University), located in Mangaluru, Karnataka, is a premier, NAAC 'A+' accredited multidisciplinary institution recognized nationally for academic excellence, clinical training, and research innovation. Built on a green, ICT-enabled campus, the university offers a wide range of undergraduate, postgraduate, doctoral, and online programs across healthcare, allied health, engineering, sciences, arts, commerce, and management. Supported by dedicated teaching hospitals, advanced simulation labs, and specialized research and technology incubation facilities, the university fosters industry-aligned learning and healthcare innovation.",
        "footerCredit": "Developed by MCA students",
        "footerEmail": "yenneethi@yenepoya.edu.in",
        "footerAddress": ["The Yenepoya Institute of Arts, Science, Commerce & Management (YIASCM)", "Kulur, Mangaluru, Karnataka"],
        "sponsorEmail": "yenneethi@yenepoya.edu.in",
        "introSub": "FOR PG STUDENTS",
        "footerInstagram": "@yenneethi",
        "footerInstagramUrl": "#",
        "contactCards": [
            {"tag": "CHIEF PATRON", "name": "Dr. Yenepoya Abdulla Kunhi", "desc": "Hon'ble Chancellor\nYenepoya (Deemed to be University)", "phone": ""},
            {"tag": "PATRON", "name": "Mr. Mohammed Farhaad Yenepoya", "desc": "Pro Chancellor", "phone": ""},
            {"tag": "PATRON", "name": "Dr. M. Vijayakumar", "desc": "Pro Chancellor", "phone": ""},
            {"tag": "PATRON", "name": "Dr. K. S. Gangadhara Somayaji", "desc": "Vice Chancellor", "phone": ""},
            {"tag": "PATRON", "name": "Dr. Aswini Dutt R", "desc": "Registrar", "phone": ""},
            {"tag": "ORGANIZING CHAIR", "name": "Prof. Jeevan Raj", "desc": "Principal - YIASCM\nDean Faculty of Commerce and Management\nYenepoya (Deemed to be University)\nMangaluru", "phone": ""},
            {"tag": "ORGANIZING CO-CHAIR", "name": "Prof. Rathnakar Shetty P", "desc": "Vice Principal - YIASCM\nDean Faculty of Science\nYenepoya (Deemed to be University)\nMangaluru", "phone": ""},
            {"tag": "ADVISORY COMMITTEE", "name": "Dr. Gayathri Babu J", "desc": "Professor, PG Coordinator\nDepartment of MBA, YIASCM", "phone": ""},
            {"tag": "ADVISORY COMMITTEE", "name": "Mr. Vasudeva Shenoy U", "desc": "Assistant Professor, PG Coordinator\nDepartment of Computer Science, YIASCM", "phone": ""},
            {"tag": "FACULTY CONVENOR", "name": "Dr. Ashwini Kundar", "desc": "Assistant Professor\nDepartment of MBA, YIASCM", "phone": "+91 9986261699"},
            {"tag": "FACULTY CONVENOR", "name": "Ms. Srijana Shet", "desc": "Assistant Professor\nDepartment of Computer Science, YIASCM", "phone": "+91 73530 64071"},
            {"tag": "FACULTY CONVENOR", "name": "Mr. Akash S", "desc": "Associate Professor\nDepartment of MBA, YIASCM", "phone": "+91 9342466696"},
            {"tag": "FACULTY CONVENOR", "name": "Ms. Ashwini K Shetty", "desc": "Assistant Professor\nDepartment of Computer Science, YIASCM", "phone": "+91 81051 96052"},
            {"tag": "STUDENT CONVENOR", "name": "Mr. Mohammad Ashfan K M", "desc": "MBA", "phone": "+91 7204204639"},
            {"tag": "STUDENT CONVENOR", "name": "Mr. Samrdh T Pushpalatha", "desc": "MCA", "phone": "+91 73060 75880"},
            {"tag": "STUDENT CONVENOR", "name": "Mr. Rithesh H L", "desc": "MBA", "phone": "+91 9353153381"},
            {"tag": "STUDENT CONVENOR", "name": "Mr. Sharath", "desc": "MCA", "phone": "+91 82175 79389"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Jishnu A J", "desc": "MBA", "phone": "+91 73562 66763"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Mohammed Althaf Boss", "desc": "MBA", "phone": "+91 98468 95273"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Shrujan P R", "desc": "MBA", "phone": "+91 91138 96306"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Mohammed Ramil PP", "desc": "MBA", "phone": "+91 81388 32436"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Ms. Varsha T K", "desc": "MCA", "phone": "+91 79074 86302"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Ms. Mahima Sharon Karkada", "desc": "MCA", "phone": "+91 74834 79762"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Shuhaib Sinan", "desc": "MCA", "phone": "+91 84314 96882"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Thejas S", "desc": "MCA", "phone": "+91 96063 70701"},
            {"tag": "ORGANIZING COMMITTEE", "name": "Mr. Nithesh", "desc": "MCA", "phone": "+91 95916 07669"},
        ],
        "aboutCards": [
            {"tag": "THE UNIVERSITY", "title": "YENEPOYA (DEEMED TO BE UNIVERSITY)", "text": "Yenepoya (Deemed to be University), located in Mangaluru, Karnataka, is a premier, NAAC 'A+' accredited multidisciplinary institution recognized nationally for academic excellence, clinical training, and research innovation. Built on a green, ICT-enabled campus, the university offers a wide range of undergraduate, postgraduate, doctoral, and online programs across healthcare, allied health, engineering, sciences, arts, commerce, and management. Supported by dedicated teaching hospitals, advanced simulation labs, and specialized research and technology incubation facilities, the university fosters industry-aligned learning and healthcare innovation."},
            {"tag": "THE FEST", "title": "YEN NEETHI 2K2VII", "text": "<b>YEN-NEETHI 2K27</b> is YIASCM’s flagship intercollegiate fest for postgraduate students, bringing together strategy, technical innovation, and healthy competition under one roof. Featuring <b>16 dynamic events</b>, the fest offers <b>5 Management</b>, <b>5 Technical</b>, and <b>6 General events</b> designed to test both domain expertise and all-around versatility. To ensure a well-rounded challenge, Management participants compete across Management and General events, while Technical participants take on Technical and General events—creating an exciting arena where future leaders and innovators showcase their skills and vie for top honors."},
            {"tag": "THE CAMPUS", "title": "YIASCM", "text": "Yenepoya Institute of Arts, Science, Commerce, and Management (YIASCM), established in 2017, is a premier constituent unit of YENEPOYA (Deemed-to-be-University). Founded with a vision to bridge academic learning and industry demands, the institution delivers high-quality, forward-thinking education across Arts, Design and Humanities, Computer Science and IT, Applied Sciences, Commerce, Finance, and Management. By combining a dynamic curriculum with practical training, YIASCM equips students with the skills and leadership qualities needed to excel in a global workforce."},
        ],
        "festRules": [
            {"t": "ELIGIBILITY", "d": "Participation is open exclusively to <b>PG Management and Technical students</b>."},
            {"t": "REGISTRATION & FEE", "d": "Register by <b>20th January 2027</b> with a participation fee of <b>₹150 per student</b>."},
            {"t": "REPORTING & VERIFICATION", "d": "All participants must report at the registration desk by <b>08:30 AM</b> with a valid <b>College ID Card</b> or <b>Bonafide Certificate</b>."},
            {"t": "DRESS CODE & CONDUCT", "d": "Punctuality, discipline, and a <b>formal dress code</b> are mandatory; any misbehaviour or malpractice will result in immediate disqualification."},
            {"t": "TECHNICAL REQUIREMENTS", "d": "Participants must bring their own <b>laptop, stable internet connection, and pen drive</b>."},
            {"t": "OVERALL CHAMPIONSHIP ELIGIBILITY", "d": "The fest features two tracks—to qualify for the <b>Management Track</b> overall championship, colleges must compete in all <b>5 Management and 3 General events</b>; for the <b>Technical Track</b>, colleges must compete in all <b>5 Technical and 3 General events</b>."},
            {"t": "AUTHORITY & DECISIONS", "d": "The judges' decisions are final and binding, and the organisers reserve the right to modify rules or schedules if necessary."}
        ],
        "sponsors": {
            "enabled": True,
            "heading": "OUR SPONSORS",
            "tiers": [
                {"title": "TITLE SPONSOR", "logos": [{"name": "", "url": "", "file": ""}]},
                {"title": "CO-SPONSORS", "logos": [{"name": "", "url": "", "file": ""}, {"name": "", "url": "", "file": ""}, {"name": "", "url": "", "file": ""}]},
                {"title": "ASSOCIATE PARTNERS", "logos": [{"name": "", "url": "", "file": ""}, {"name": "", "url": "", "file": ""}, {"name": "", "url": "", "file": ""}, {"name": "", "url": "", "file": ""}]},
            ],
        },
    },
    "images": {"paymentQr": "assets/images/QR.jpeg", "ynLogo": "assets/images/yn-logo.png",
               "yenepoyaLogo": "assets/images/yenepoya-logo.svg",
               "yenepoyaLogoV": "assets/images/yenepoya_logo_V.svg",
               "brochure": "assets/pdf/yen-neethi-2k27.pdf"},
    "events": [],
}

# Seed default events from the events-data section of js/main.js so admin starts with the live lineup.
# Handles both the old 8-field rows and the extended 14-field rows with coordinators:
# [track, name, theme, min, max, rounds, about, rules, facN, facP, s1n, s1p, s2n, s2p]
_DEFAULT_EVENTS_SEEDED = False
_COORD_DEFAULT = {"n": "", "p": ""}


def _parse_row_fields(text):
    out = []
    for s, n in re.findall(r'"((?:[^"\\]|\\.)*)"|(\d+)', text):
        out.append(json.loads('"' + s + '"') if n == "" else int(n))
    return out


def _seed_default_events():
    global _DEFAULT_EVENTS_SEEDED
    if _DEFAULT_EVENTS_SEEDED:
        return
    _DEFAULT_EVENTS_SEEDED = True
    try:
        src = open(EVENTS_DATA_JS, encoding="utf-8").read()
    except OSError:
        return
    m = re.search(r"const D = \[(.*?)\n  \];", src, re.S)
    if not m:
        return
    rows = []
    for rm in re.finditer(r"\[([^\[\]]*)\]", m.group(1)):
        f = _parse_row_fields(rm.group(1))
        if len(f) not in (8, 14) or f[0] not in ("M", "T", "G"):
            continue
        coords = list(f[8:14]) if len(f) == 14 else ["TBA", "+91 00000 00000"] * 3
        rows.append({"track": f[0], "name": f[1], "theme": f[2], "min": f[3], "max": f[4],
                     "rounds": str(f[5]).split("|"), "about": f[6], "rules": str(f[7]).split("|"),
                     "faculty": {"n": coords[0], "p": coords[1]},
                     "students": [{"n": coords[2], "p": coords[3]}, {"n": coords[4], "p": coords[5]}]})
    if rows:
        DEFAULT_CONTENT["events"] = rows


def _ensure_coords(e):
    e.setdefault("faculty", dict(_COORD_DEFAULT))
    sts = e.get("students")
    if not isinstance(sts, list):
        sts = []
    while len(sts) < 2:
        sts.append(dict(_COORD_DEFAULT))
    e["students"] = sts[:2]
    return e


def load_content():
    _seed_default_events()
    try:
        with open(CONTENT_FILE, encoding="utf-8") as f:
            data = json.load(f)
    except (OSError, ValueError):
        return json.loads(json.dumps(DEFAULT_CONTENT))
    # fill any missing keys with defaults (forward-compatible)
    merged = json.loads(json.dumps(DEFAULT_CONTENT))
    for k, v in data.items():
        if k == "events" and isinstance(v, list) and v:
            merged["events"] = v
        elif isinstance(v, dict) and isinstance(merged.get(k), dict):
            merged[k].update(v)
        elif v not in (None, ""):
            merged[k] = v
    if not merged["events"]:
        merged["events"] = list(DEFAULT_CONTENT["events"])
    for e in merged["events"]:
        _ensure_coords(e)
    return merged


def _js_str(s):
    return json.dumps(str(s), ensure_ascii=False)


def rewrite_events_data_js(content):
    """Persist admin event/phone/fee edits into the events-data section of js/main.js so every page picks them up."""
    try:
        src = open(EVENTS_DATA_JS, encoding="utf-8").read()
    except OSError as err:
        return False, f"main.js not found: {err}"
    s = content["settings"]
    src, n1 = re.subn(r"const FEE = \d+, CHAMPION_CORE = \d+, CHAMPION_GENERAL = \d+, MAX_PEOPLE = \d+;",
                      f"const FEE = {int(s['fee'])}, CHAMPION_CORE = {int(s['championCore'])}, "
                      f"CHAMPION_GENERAL = {int(s['championGeneral'])}, MAX_PEOPLE = {int(s['maxPeople'])};", src)
    src, n2 = re.subn(r'const DATE = ".*?";', f"const DATE = {_js_str(s['date'])};", src)
    src, n3 = re.subn(r"const HERO = \{ n: .*?, t: .*? \};",
                      f"const HERO = {{ n: {_js_str(s['heroN'])}, t: {_js_str(s['heroT'])} }};", src)
    contacts_js = "[" + ", ".join(
        f"{{ n: {_js_str(c['n'])}, p: {_js_str(c['p'])} }}" for c in content["contacts"]) + "]"
    src, n4 = re.subn(r"const CONTACTS = \[.*?\];", f"const CONTACTS = {contacts_js};", src)
    d_rows = []
    for e in content["events"]:
        _ensure_coords(e)
        fac, st = e["faculty"], e["students"]
        d_rows.append(
            f"[{_js_str(e['track'])},{_js_str(e['name'])},{_js_str(e['theme'])},"
            f"{int(e['min'])},{int(e['max'])},{_js_str('|'.join(e['rounds']))},"
            f"{_js_str(e['about'])},{_js_str('|'.join(e['rules']))},"
            f"{_js_str(fac['n'])},{_js_str(fac['p'])},"
            f"{_js_str(st[0]['n'])},{_js_str(st[0]['p'])},"
            f"{_js_str(st[1]['n'])},{_js_str(st[1]['p'])}]")
    d_block = "  const D = [\n    " + ",\n    ".join(d_rows) + ",\n  ];"
    src, n5 = re.subn(r"  const D = \[.*?\n  \];", d_block, src, flags=re.S)
    if min(n1, n2, n3, n4, n5) < 1:
        return False, "events-data section format changed — could not rewrite main.js."
    open(EVENTS_DATA_JS, "w", encoding="utf-8").write(src)
    return True, ""


def save_content(data):
    open(CONTENT_FILE, "w", encoding="utf-8").write(json.dumps(data, ensure_ascii=False, indent=2))
    return rewrite_events_data_js(data)


def check_admin(req=None):
    req = req or request
    pw = req.headers.get("X-Admin-Password", "") or req.args.get("password", "")
    return pw == ADMIN_PASSWORD


def need_admin():
    if not check_admin():
        return jsonify({"ok": False, "error": "Wrong admin password."}), 401
    return None


def validate_content(data):
    if not isinstance(data, dict):
        return "Invalid content."
    s = data.get("settings") or {}
    try:
        if int(s.get("fee", 0)) <= 0:
            return "Fee must be a positive number."
        if int(s.get("championCore", 0)) < 1 or int(s.get("championGeneral", 0)) < 1:
            return "Overall-title needs must be at least 1."
        int(s.get("maxPeople", 1))
    except (ValueError, TypeError):
        return "Fee / Overall numbers must be numbers."
    for key in ("heroN", "heroT", "date"):
        if not str(s.get(key, "")).strip():
            return f"Settings.{key} is required."
    contacts = data.get("contacts")
    if not isinstance(contacts, list) or not contacts:
        return "At least one contact is required."
    for c in contacts:
        if not str(c.get("n", "")).strip() or not str(c.get("p", "")).strip():
            return "Every contact needs a name and a phone number."
    events = data.get("events")
    if not isinstance(events, list) or not events:
        return "At least one event is required."
    for e in events:
        if e.get("track") not in ("M", "T", "G"):
            return f"Event '{e.get('name', '?')}' needs track M, T or G."
        if not str(e.get("name", "")).strip() or not str(e.get("theme", "")).strip():
            return "Every event needs a name and a theme."
        try:
            mn, mx = int(e.get("min", 0)), int(e.get("max", 0))
        except (ValueError, TypeError):
            return f"Team size for '{e.get('name', '?')}' must be numbers."
        if mn < 1 or mx < mn or mx > 12:
            return f"Team size for '{e.get('name', '?')}' must satisfy 1 ≤ min ≤ max ≤ 12."
        e["min"], e["max"] = mn, mx
        for k in ("rounds", "rules"):
            v = e.get(k)
            if isinstance(v, str):
                v = [x.strip() for x in v.replace("\r", "\n").split("\n") if x.strip()]
            if v is None:
                v = []
            if not isinstance(v, list):
                return f"Event '{e.get('name', '?')}' has invalid {k}."
            e[k] = [str(x).strip() for x in v if str(x).strip()] 
        e["about"] = str(e.get("about", "")).strip()
        fac = e.get("faculty") or {}
        fac = {"n": str(fac.get("n", "")).strip(), "p": str(fac.get("p", "")).strip()}
        e["faculty"] = fac
        sts = e.get("students")
        if not isinstance(sts, list):
            sts = []
        while len(sts) < 2:
            sts.append({"n": "", "p": ""})
        e["students"] = [
            {"n": str(sts[i].get("n", "")).strip(), "p": str(sts[i].get("p", "")).strip()}
            for i in range(2)
        ]
    texts = data.get("texts") or {}
    for c in texts.get("aboutCards", []):
        if not str(c.get("tag", "")).strip() or not str(c.get("title", "")).strip() or not str(c.get("text", "")).strip():
            return "Every About card needs a tag, a title and a text."
    for r in texts.get("festRules", []):
        if not str(r.get("t", "")).strip() or not str(r.get("d", "")).strip():
            return "Every fest rule needs a title and a text."
    return ""


@app.route("/")
def home():
    return "YEN NEETHI backend is running."


@app.route("/admin")
@app.route("/admin.html")
def admin_page():
    return send_from_directory(REPO_ROOT, "admin.html")


@app.route("/api/register", methods=["POST"])
def register():
    # ---- read data ----
    try:
        data = json.loads(request.form.get("data", ""))
    except ValueError:
        return fail("Invalid form data.")
    shot = request.files.get("screenshot")

    college = str(data.get("college", "")).strip()
    leader = str(data.get("leader", "")).strip()
    lphone = str(data.get("phone", "")).strip()
    temail = str(data.get("email", "")).strip()
    mode = "Individual" if data.get("mode") == "individual" else "Group"
    events = data.get("events") or []
    fee = int(data.get("fee") or 0)
    paid = str(data.get("paid", "")).lower() in ("1", "true", "yes")
    core_n = int(data.get("coreN") or 0)
    gen_n = int(data.get("gen") or 0)

    # ---- validate ----
    if not college or not leader:
        return fail("College name and team leader name are required.")
    if not PHONE_RE.match(lphone):
        return fail("Team leader phone must be a valid 10-digit number.")
    if not MAIL_RE.match(temail):
        return fail("Team email is invalid.")
    if not events:
        return fail("Select at least one event.")
    if mode == "Individual" and len(events) != 1:
        return fail("Individual entry allows only one event.")
    if mode == "Group" and len(events) < 2:
        return fail("Group entry needs at least 2 events. For a single event use Individual.")
    if fee <= 0:
        return fail("Invalid fee.")
    if not paid:
        return fail("Please tick the 'I have paid' box.")
    if not shot or not shot.filename:
        return fail("Payment screenshot is required.")
    ext = shot.filename.rsplit(".", 1)[-1].lower() if "." in shot.filename else ""
    if ext not in ALLOWED_EXT:
        return fail("Screenshot must be an image (png, jpg, jpeg, webp, gif).")
    utr = str(data.get("utr", "")).strip()
    if not re.fullmatch(r"[A-Za-z0-9]{6,30}", utr):
        return fail("Enter a valid UTR number (6-30 letters/numbers) from your payment app, along with the screenshot.")

    student_rows = []
    for ev in events:
        ename = str(ev.get("name", "")).strip()
        members = ev.get("members") or []
        if not ename or not members:
            return fail("Each event needs at least one member.")
        for m in members:
            n, p, e = str(m.get("name", "")).strip(), str(m.get("phone", "")).strip(), str(m.get("email", "")).strip()
            if not n:
                return fail(f"Member name missing in {ename}.")
            if not PHONE_RE.match(p):
                return fail(f"Invalid phone number for {n} in {ename}.")
            if not MAIL_RE.match(e):
                return fail(f"Invalid email for {n} in {ename}.")
            student_rows.append((ename, n, p, e))

    no_events = len(events)
    no_students = len(student_rows)
    total = no_students * fee   # computed on the server, not trusted from browser
    eligible = "Eligible" if (mode == "Group" and core_n >= CORE_NEED and gen_n >= GENERAL_NEED) else "Not Eligible"

    # ---- save ----
    conn = None
    saved_path = None
    try:
        conn = get_conn()
        cur = conn.cursor()

        if ENFORCE_ONE_TEAM_PER_EVENT:
            for ev in events:
                cur.execute(
                    """SELECT 1 FROM student_details s JOIN teams t ON t.team_id = s.team_id
                       WHERE LOWER(t.college_name)=LOWER(%s) AND s.event_name=%s LIMIT 1""",
                    (college, ev["name"]),
                )
                if cur.fetchone():
                    conn.close()
                    return fail(f"{college} has already registered a team for {ev['name']}. Only one team per event is allowed.")

        team_id = new_team_id(cur)
        filename = f"{team_id}.{ext}"
        saved_path = os.path.join(UPLOAD_DIR, filename)
        shot.save(saved_path)

        cur.execute(
            "INSERT INTO teams (team_id, college_name, registration_type, overall_eligible, leader_phone, team_email) "
            "VALUES (%s,%s,%s,%s,%s,%s)",
            (team_id, college, mode, eligible, lphone, temail),
        )
        cur.executemany(
            "INSERT INTO student_details (team_id, team_leader_name, event_name, student_name, phone_number, email_id) "
            "VALUES (%s,%s,%s,%s,%s,%s)",
            [(team_id, leader, *r) for r in student_rows],
        )
        cur.execute(
            "INSERT INTO payments (team_id, payment_screenshot, utr_number, no_of_events, no_of_students, total_amount, payment_status, paid_at) "
            "VALUES (%s,%s,%s,%s,%s,%s,'Paid',NOW())",
            (team_id, filename, utr, no_events, no_students, total),
        )
        conn.commit()
        return jsonify({"ok": True, "team_id": team_id, "total": total, "eligible": eligible})
    except Exception as err:
        if conn:
            conn.rollback()
        if saved_path and os.path.exists(saved_path):
            os.remove(saved_path)
        print("DB error:", err)
        return fail("Database error. Is MySQL running? " + str(err), 500)
    finally:
        if conn and conn.is_connected():
            conn.close()


@app.route("/api/content")
def api_content():
    """Public: editable website content (events, fee, contacts, texts, images)."""
    return jsonify(load_content())


@app.route("/api/admin/check")
def api_admin_check():
    err = need_admin()
    if err:
        return err
    return jsonify({"ok": True})


@app.route("/api/admin/content", methods=["POST"])
def api_admin_content():
    err = need_admin()
    if err:
        return err
    try:
        data = request.get_json(force=True)
    except ValueError:
        return fail("Invalid JSON.")
    msg = validate_content(data)
    if msg:
        return fail(msg)
    # preserve current image paths unless the admin sent new ones
    old = load_content()
    imgs = data.get("images") or {}
    for k in old["images"]:
        if not str(imgs.get(k, "")).strip():
            imgs[k] = old["images"][k]
    data["images"] = {**old["images"], **imgs}
    try:
        ok, why = save_content(data)
    except OSError as err:
        return fail(f"Could not save content: {err}", 500)
    if not ok:
        return fail(why, 500)
    return jsonify({"ok": True})


@app.route("/api/admin/upload-image", methods=["POST"])
def api_admin_upload_image():
    err = need_admin()
    if err:
        return err
    kind = request.form.get("kind", "")
    if kind not in IMAGE_SLOTS:
        return fail("Unknown image slot.")
    f = request.files.get("image")
    if not f or not f.filename:
        return fail("Choose an image file.")
    ext = f.filename.rsplit(".", 1)[-1].lower() if "." in f.filename else ""
    if kind == "brochure":
        if ext != "pdf":
            return fail("Brochure must be a PDF file.")
        max_size = 10 * 1024 * 1024
        size_error = "Brochure must be under 10 MB."
    else:
        if ext not in IMAGE_EXT:
            return fail("Image must be png, jpg, jpeg, webp, gif or svg.")
        max_size = 5 * 1024 * 1024
        size_error = "Image must be under 5 MB."
    f.seek(0, os.SEEK_END)
    if f.tell() > max_size:
        return fail(size_error)
    f.seek(0)
    rel = IMAGE_SLOTS[kind] + "." + ("jpg" if ext == "jpeg" else ext)
    # remove older extension variants of the same slot
    base = os.path.join(REPO_ROOT, IMAGE_SLOTS[kind])
    for e in set(IMAGE_EXT) | {"pdf"}:
        actual_ext = "jpg" if e == "jpeg" else e
        p = f"{base}.{actual_ext}"
        if os.path.abspath(p) != os.path.abspath(os.path.join(REPO_ROOT, rel)) and os.path.exists(p):
            try:
                os.remove(p)
            except OSError:
                pass
    dest = os.path.join(REPO_ROOT, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    f.save(dest)
    content = load_content()
    content["images"][kind] = rel.replace("\\", "/")
    try:
        open(CONTENT_FILE, "w", encoding="utf-8").write(json.dumps(content, ensure_ascii=False, indent=2))
    except OSError as err:
        return fail(f"Saved image but could not update content: {err}", 500)
    return jsonify({"ok": True, "url": content["images"][kind]})


@app.route("/api/admin/upload-sponsor", methods=["POST"])
def api_admin_upload_sponsor():
    err = need_admin()
    if err:
        return err
    f = request.files.get("image")
    if not f or not f.filename:
        return fail("Choose an image file.")
    ext = f.filename.rsplit(".", 1)[-1].lower() if "." in f.filename else ""
    if ext not in IMAGE_EXT:
        return fail("Image must be png, jpg, jpeg, webp, gif or svg.")
    f.seek(0, os.SEEK_END)
    if f.tell() > 5 * 1024 * 1024:
        return fail("Image must be under 5 MB.")
    f.seek(0)
    dest_dir = os.path.join(REPO_ROOT, "assets", "sponsors")
    os.makedirs(dest_dir, exist_ok=True)
    filename = f"{int(time.time())}-{secure_filename(f.filename)}"
    f.save(os.path.join(dest_dir, filename))
    return jsonify({"ok": True, "url": f"assets/sponsors/{filename}"})


def _db_rows(query, args=()):
    conn = get_conn()
    try:
        cur = conn.cursor(dictionary=True)
        cur.execute(query, args)
        rows = cur.fetchall()
        cur.close()
        return rows
    finally:
        if conn.is_connected():
            conn.close()


@app.route("/api/admin/summary")
def api_admin_summary():
    err = need_admin()
    if err:
        return err
    try:
        totals = _db_rows("SELECT COUNT(*) c FROM teams")[0]["c"]
        students = _db_rows("SELECT COUNT(*) c FROM student_details")[0]["c"]
        amount = _db_rows("SELECT COALESCE(SUM(total_amount),0) s FROM payments")[0]["s"]
        eligible = _db_rows("SELECT COUNT(*) c FROM teams WHERE overall_eligible='Eligible'")[0]["c"]
        per_event_rows = _db_rows(
            "SELECT event_name, COUNT(DISTINCT team_id) teams, COUNT(*) students "
            "FROM student_details GROUP BY event_name")
        # Show ALL official events (0 when nobody registered), in lineup order.
        # Stale names in the DB (old/renamed events) are appended at the end flagged old.
        official = [(e.get("name", ""), e.get("theme", ""), e.get("track", ""))
                    for e in load_content().get("events", [])]
        by_name = {}
        for r in per_event_rows:
            key = str(r["event_name"]).strip().lower()
            old = by_name.get(key, {"teams": 0, "students": 0})
            by_name[key] = {"teams": old["teams"] + int(r["teams"]),
                            "students": old["students"] + int(r["students"])}
        per_event, seen = [], set()
        for name, theme, track in official:
            key = name.strip().lower()
            seen.add(key)
            c = by_name.get(key, {"teams": 0, "students": 0})
            per_event.append({"event": name, "theme": theme, "track": track,
                              "teams": c["teams"], "students": c["students"]})
        for r in per_event_rows:
            if str(r["event_name"]).strip().lower() not in seen:
                per_event.append({"event": r["event_name"], "theme": "", "track": "",
                                  "teams": int(r["teams"]), "students": int(r["students"]),
                                  "old": True})
        per_college = _db_rows(
            "SELECT t.college_name college, COUNT(DISTINCT t.team_id) teams, "
            "COALESCE(SUM(p.total_amount),0) amount, "
            "(SELECT COUNT(*) FROM student_details s WHERE s.team_id IN "
            " (SELECT team_id FROM teams t2 WHERE t2.college_name=t.college_name)) students "
            "FROM teams t LEFT JOIN payments p ON p.team_id=t.team_id "
            "GROUP BY t.college_name ORDER BY teams DESC")
    except Exception as err:
        return fail(f"Database error. Is MySQL running? {err}", 500)
    return jsonify({"ok": True, "totals": {"teams": totals, "students": students,
                                            "amount": int(amount), "eligible": eligible},
                    "perEvent": per_event, "perCollege": per_college})


@app.route("/api/admin/table")
def api_admin_table():
    err = need_admin()
    if err:
        return err
    table = request.args.get("table", "")
    q = (request.args.get("q", "") or "").strip().lower()
    try:
        limit = min(max(int(request.args.get("limit", 500)), 1), 5000)
    except ValueError:
        limit = 500
    queries = {
        "teams": ("SELECT t.team_id, t.college_name, t.registration_type, t.overall_eligible, "
                  "t.leader_phone, t.team_email, t.created_at, COALESCE(p.total_amount,0) total_amount, "
                  "COALESCE(p.no_of_events,0) no_of_events, COALESCE(p.no_of_students,0) no_of_students, "
                  "COALESCE(p.payment_status,'') payment_status, COALESCE(p.payment_screenshot,'') payment_screenshot "
                  "FROM teams t LEFT JOIN payments p ON p.team_id=t.team_id ORDER BY t.created_at DESC LIMIT %s",
                  (limit,)),
        "students": ("SELECT s.id, s.team_id, t.college_name, s.team_leader_name, s.event_name, "
                     "s.student_name, s.phone_number, s.email_id FROM student_details s "
                     "LEFT JOIN teams t ON t.team_id=s.team_id ORDER BY s.id DESC LIMIT %s", (limit,)),
        "payments": ("SELECT p.id, p.team_id, t.college_name, p.payment_screenshot, p.utr_number, p.no_of_events, "
                     "p.no_of_students, p.total_amount, p.payment_status, p.paid_at FROM payments p "
                     "LEFT JOIN teams t ON t.team_id=p.team_id ORDER BY p.id DESC LIMIT %s", (limit,)),
    }
    if table not in queries:
        return fail("Unknown table.")
    try:
        rows = _db_rows(*queries[table])
    except Exception as err:
        return fail(f"Database error. Is MySQL running? {err}", 500)
    if q:
        rows = [r for r in rows if any(q in str(v).lower() for v in r.values())]
    for r in rows:
        for k, v in list(r.items()):
            if not isinstance(v, (str, int, float, type(None))):
                r[k] = str(v)
        if r.get("payment_screenshot"):
            r["screenshot_url"] = "/uploads/" + str(r["payment_screenshot"])
    return jsonify({"ok": True, "rows": rows})


@app.route("/api/admin/export")
def api_admin_export():
    err = need_admin()
    if err:
        return err
    table = request.args.get("table", "")
    queries = {
        "teams": ("SELECT team_id, college_name, registration_type, overall_eligible, leader_phone, "
                  "team_email, created_at FROM teams ORDER BY created_at DESC"),
        "students": ("SELECT s.team_id, t.college_name, s.team_leader_name, s.event_name, s.student_name, "
                     "s.phone_number, s.email_id FROM student_details s "
                     "LEFT JOIN teams t ON t.team_id=s.team_id ORDER BY s.id DESC"),
        "payments": ("SELECT p.team_id, t.college_name, p.payment_screenshot, p.utr_number, p.no_of_events, p.no_of_students, "
                     "p.total_amount, p.payment_status, p.paid_at FROM payments p "
                     "LEFT JOIN teams t ON t.team_id=p.team_id ORDER BY p.id DESC"),
    }
    if table not in queries:
        return fail("Unknown table.")
    try:
        rows = _db_rows(queries[table])
    except Exception as err:
        return fail(f"Database error. Is MySQL running? {err}", 500)
    buf = io.StringIO()
    buf.write("﻿")
    w = csv.writer(buf)
    if rows:
        w.writerow(list(rows[0].keys()))
        for r in rows:
            w.writerow(list(r.values()))
    else:
        w.writerow(["no rows"])
    return Response(buf.getvalue(), content_type="text/csv; charset=utf-8",
                    headers={"Content-Disposition": f"attachment; filename=yen-neethi-{table}.csv"})


@app.route("/uploads/<path:filename>")
def serve_upload(filename):
    return send_from_directory(UPLOAD_DIR, filename)


@app.route("/site-images/<path:filename>")
def serve_site_image(filename):
    return send_from_directory(os.path.join(REPO_ROOT, "assets", "images"), filename)


@app.route("/assets/<path:filename>")
def serve_asset(filename):
    return send_from_directory(os.path.join(REPO_ROOT, "assets"), filename)


if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=int(os.environ.get("YN_BACKEND_PORT", "5003")), debug=True)