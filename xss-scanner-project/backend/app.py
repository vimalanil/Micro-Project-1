# backend/app.py
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
import urllib.parse
import json
from io import BytesIO
import time

app = Flask(__name__)
CORS(app)

# --- XSS payloads ---
xss_payloads = [
    "<script>alert('XSS')</script>",
    "'><script>alert('XSS')</script>",
    "<img src=x onerror=alert('XSS')>",
    "<svg/onload=alert('XSS')>",
]

# --- Scanner functions ---
def get_forms(url):
    try:
        resp = requests.get(url, timeout=10)
        soup = BeautifulSoup(resp.text, "html.parser")
        return soup.find_all("form")
    except Exception:
        return []

def submit_form(form, base_url, payload):
    action = form.get("action")
    method = form.get("method", "get").lower()
    inputs = form.find_all(["input", "textarea", "button"])
    form_data = {}
    for tag in inputs:
        name = tag.get("name")
        if not name:
            continue
        if tag.get("type") == "hidden":
            form_data[name] = tag.get("value", "")
        else:
            form_data[name] = payload

    target_url = urllib.parse.urljoin(base_url, action) if action else base_url
    try:
        if method == "post":
            resp = requests.post(target_url, data=form_data, timeout=10)
        else:
            resp = requests.get(target_url, params=form_data, timeout=10)
        if payload in resp.text:
            return True, target_url, resp.text[:2000]
    except Exception:
        pass
    return False, target_url, ""

def scan_xss_on_page(url):
    findings = []
    forms = get_forms(url)
    for form in forms:
        for payload in xss_payloads:
            found, tested_url, snippet = submit_form(form, url, payload)
            if found:
                findings.append({
                    "page": url,
                    "tested_url": tested_url,
                    "payload": payload,
                    "snippet": snippet
                })
    return findings

def crawl_and_scan(seed_url):
    results = []
    try:
        resp = requests.get(seed_url, timeout=10)
        soup = BeautifulSoup(resp.text, "html.parser")
        links = set(a.get("href") for a in soup.find_all("a") if a.get("href"))
    except Exception:
        links = set()

    for link in links:
        try:
            full = urllib.parse.urljoin(seed_url, link)
            results.extend(scan_xss_on_page(full))
        except Exception:
            pass

    results.extend(scan_xss_on_page(seed_url))
    return results

# --- API endpoints ---
@app.route("/scan", methods=["POST"])
def scan():
    data = request.json or {}
    url = data.get("url")
    if not url:
        return jsonify({"error": "URL required"}), 400

    if not url.startswith("http"):
        url = "http://" + url

    start = time.time()
    findings = crawl_and_scan(url)
    elapsed = time.time() - start

    report = {
        "target": url,
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
        "elapsed_seconds": round(elapsed, 2),
        "vulnerabilities": findings
    }
    return jsonify(report), 200

@app.route("/report", methods=["POST"])
def report_download():
    data = request.json or {}
    report = data.get("report")
    if not report:
        return jsonify({"error": "report JSON required"}), 400

    buf = BytesIO()
    buf.write(json.dumps(report, indent=2).encode("utf-8"))
    buf.seek(0)
    filename = f"xss_report_{int(time.time())}.json"
    return send_file(buf, as_attachment=True, download_name=filename, mimetype="application/json")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
