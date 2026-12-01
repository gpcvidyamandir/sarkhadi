// cms-loader.js
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, get, push } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQ5UcbIZDdByY_zCwPolSFF46ddGVP9jg",
  authDomain: "gpc-vidya-mandir.firebaseapp.com",
  databaseURL: "https://gpc-vidya-mandir-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "gpc-vidya-mandir",
  storageBucket: "gpc-vidya-mandir.firebasestorage.app",
  messagingSenderId: "670246224000",
  appId: "1:670246224000:web:b8d7cba5a1eccfb7fe2665"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getDatabase(app);

// 1. LIVE SCHOOL SETTINGS & TOP NOTICE BANNER
get(ref(db, "settings")).then((snap) => {
  if (!snap.exists()) return;
  const s = snap.val();

  if (s.phone) {
    document.querySelectorAll("[data-phone]").forEach((el) => {
      el.textContent = s.phone;
      el.href = "tel:" + s.phone.replace(/\s/g, "");
    });
  }

  if (s.whatsapp) {
    document.querySelectorAll("[data-whatsapp]").forEach((el) => {
      el.href = "https://wa.me/" + s.whatsapp.replace(/\D/g, "");
    });
  }

  if (s.noticeTitle) {
    const el = document.querySelector("[data-notice-title]");
    if (el) el.textContent = s.noticeTitle;
  }

  if (s.noticeText) {
    const el = document.querySelector("[data-notice-text]");
    if (el) el.textContent = s.noticeText;
  }

  if (s.noticeButton) {
    const el = document.querySelector("[data-notice-button]");
    if (el) {
      el.textContent = s.noticeButton;
      if (s.noticeLink) el.href = s.noticeLink;
    }
  }
});

// 2. LIVE ANNOUNCEMENT BANNER (#school-announcement)
get(ref(db, "announcement")).then((snap) => {
  const banner = document.getElementById("school-announcement");
  if (!banner || !snap.exists()) return;

  const a = snap.val();

  if (a.show === false) {
    banner.style.display = "none";
    return;
  } else {
    banner.style.display = "";
  }

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setTxt("announcementBadge", a.badge);
  setTxt("announcementTitle", a.title);
  setTxt("announcementDescription", a.description);
  setTxt("announcementHighlight", a.highlight);

  const pBtn = document.getElementById("announcementPrimary");
  if (pBtn && a.primaryButton) {
    if (a.primaryButton.text) pBtn.textContent = a.primaryButton.text;
    if (a.primaryButton.link) pBtn.href = a.primaryButton.link;
  }

  const sBtn = document.getElementById("announcementSecondary");
  if (sBtn && a.secondaryButton) {
    if (sBtn.text) sBtn.textContent = a.secondaryButton.text;
    if (sBtn.link) sBtn.href = a.secondaryButton.link;
  }
});

// 3. ADMISSION ENQUIRY FORM KO FIREBASE MEIN BHI SAVE KAREIN
document.querySelectorAll("#admissionEnquiryForm").forEach((form) => {
  form.addEventListener("submit", () => {
    const enquiry = {
      parentName: document.getElementById("parentName")?.value || "",
      studentName: document.getElementById("studentName")?.value || "",
      mobile: document.getElementById("mobile")?.value || "",
      admissionClass: document.getElementById("class")?.value || "",
      location: document.getElementById("location")?.value || "",
      message: document.getElementById("message")?.value || "",
      createdAt: new Date().toLocaleString("en-IN"),
      status: "New"
    };
    push(ref(db, "enquiries"), enquiry);
  });
});
