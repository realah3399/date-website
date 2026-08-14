const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");

const questionScreen = document.getElementById("screen-question");
const dateScreen = document.getElementById("screen-date");
const successScreen = document.getElementById("screen-success");

const dateForm = document.getElementById("dateForm");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const submitBtn = document.getElementById("submitBtn");
const statusEl = document.getElementById("status");
const successDate = document.getElementById("successDate");
const successTime = document.getElementById("successTime");
const backBtn = document.getElementById("backBtn");

const texts = [
    "مطمئنی؟ 🥺",
    "یه بار فکر کن 😔",
    "قول میدم خوش بگذره ❤️",
    "هنوزم نه؟ 😭",
    "دلم شکست 💔",
    "باشه... ولی دوباره فکر کن 🥹",
    "فقط آره رو بزن 😂",
    "دیگه نه نزن 😭"
];

const NTFY_TOPIC = "ahooradate2026";
const NTFY_URL = `https://ntfy.sh/${NTFY_TOPIC}`;

let scale = 1;
let index = 0;

function show(screen) {
    questionScreen.hidden = screen !== questionScreen;
    dateScreen.hidden = screen !== dateScreen;
    successScreen.hidden = screen !== successScreen;
}

function setStatus(message, kind = "normal") {
    statusEl.textContent = message;
    statusEl.style.color =
        kind === "error" ? "#ffd7d7" :
        kind === "success" ? "#bfffd0" :
        "#fff";
}

function getTodayISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

noBtn.addEventListener("click", () => {
    if (index < texts.length) {
        question.textContent = texts[index];
    }

    index++;
    scale += 0.25;

    yesBtn.style.transform = `scale(${scale})`;

    const noScale = Math.max(0.1, 1 - scale / 5);
    noBtn.style.transform = `scale(${noScale})`;

    if (scale > 3.2) {
        noBtn.style.display = "none";
    }
});

yesBtn.addEventListener("click", () => {
    show(dateScreen);

    if (!dateInput.value) {
        dateInput.value = getTodayISO();
    }

    setStatus("");
    dateInput.focus();
});

dateForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!dateInput.value || !timeInput.value) {
        setStatus("لطفاً تاریخ و ساعت را کامل انتخاب کن.", "error");
        return;
    }

    const date = dateInput.value;
    const time = timeInput.value;

    const message =
`❤️ یکی قبول کرد!

📅 تاریخ:
${date}

🕒 ساعت:
${time}`;

    submitBtn.disabled = true;
    submitBtn.textContent = "در حال ثبت...";

    try {
        const response = await fetch(NTFY_URL, {
            method: "POST",
            body: message
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        successDate.textContent = date;
        successTime.textContent = time;
        show(successScreen);
    } catch (error) {
        console.error("ntfy publish failed:", error);
        setStatus(
            "ارسال اعلان انجام نشد. اتصال اینترنت و Topic را بررسی کن و دوباره تلاش کن.",
            "error"
        );
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "ثبت ❤️";
    }
});

backBtn.addEventListener("click", () => {
    show(dateScreen);
    setStatus("");
});

dateInput.min = getTodayISO();
