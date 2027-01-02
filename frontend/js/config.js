// Set this to the public URL of the deployed Express API before publishing.
window.API_ORIGIN = "https://chennai-civic-issues-reporting-website-fina-production-ebc5eaf0.up.railway.app";

window.getAuthHeaders = function (role) {
    const token = localStorage.getItem(`${role}Token`);
    return token ? { Authorization: `Bearer ${token}` } : {};
};

window.getImageUrl = function (imageValue) {
    if (!imageValue) return "";
    if (/^https?:\/\//i.test(imageValue)) return imageValue;
    return `${window.API_ORIGIN}/uploads/${imageValue}`;
};

const translations = {
    en: {},
    ta: {
        "Home": "முகப்பு",
        "Features": "அம்சங்கள்",
        "How It Works": "இது எப்படிச் செயல்படும்",
        "Impact": "தாக்கம்",
        "User Login": "பயனர் உள்நுழைவு",
        "Worker Login": "பணியாளர் உள்நுழைவு",
        "Admin Login": "நிர்வாகி உள்நுழைவு",
        "Dashboard": "கட்டுப்பாட்டு மையம்",
        "Ward Heatmap": "வார்டு வரைபடம்",
        "Workers": "பணியாளர்கள்",
        "Logout": "வெளியேறு",
        "Login": "உள்நுழைவு",
        "Register": "பதிவு",
        "Report Issue": "சிக்கலைப் புகாரளி",
        "Track Status": "நிலையைக் கண்காணி",
        "Create User Account": "பயனர் கணக்கை உருவாக்கு",
        "Create Admin Account": "நிர்வாகி கணக்கை உருவாக்கு",
        "Create Account": "கணக்கை உருவாக்கு",
        "User Registration": "பயனர் பதிவு",
        "Admin Registration": "நிர்வாகி பதிவு",
        "Full Name": "முழு பெயர்",
        "Full Name *": "முழு பெயர் *",
        "Email Address": "மின்னஞ்சல் முகவரி",
        "Email Address *": "மின்னஞ்சல் முகவரி *",
        "Username *": "பயனர்பெயர் *",
        "Password *": "கடவுச்சொல் *",
        "Confirm Password *": "கடவுச்சொல்லை உறுதிப்படுத்து *",
        "Phone Number": "தொலைபேசி எண்",
        "Phone Number *": "தொலைபேசி எண் *",
        "Address": "முகவரி",
        "Address *": "முகவரி *",
        "Ward Number": "வார்டு எண்",
        "Ward Number *": "வார்டு எண் *",
        "Secret Code: Admin@2026 *": "ரகசியக் குறியீடு: Admin@2026 *",
        "Email": "மின்னஞ்சல்",
        "Password": "கடவுச்சொல்",
        "Back to Home": "முகப்புக்குத் திரும்பு",
        "Already have an account?": "ஏற்கனவே கணக்கு உள்ளதா?",
        "Don't have an account?": "கணக்கு இல்லையா?",
        "Register here": "இங்கே பதிவு செய்க",
        "Login here": "இங்கே உள்நுழைக",
        "Submit Complaint": "புகாரை சமர்ப்பி",
        "Pinpoint Location": "துல்லியமான இருப்பிடம்",
        "Search": "தேடு",
        "Use My Current Location": "எனது தற்போதைய இருப்பிடத்தைப் பயன்படுத்து",
        "Describe the issue": "சிக்கலை விவரிக்கவும்",
        "Track Complaint Status": "புகார் நிலையைக் கண்காணி",
        "Worker Dashboard": "பணியாளர் கட்டுப்பாட்டு மையம்",
        "Worker Management": "பணியாளர் மேலாண்மை",
        "Add New Worker": "புதிய பணியாளரைச் சேர்",
        "Assigned Ward Number": "ஒதுக்கப்பட்ட வார்டு எண்",
        "Specialization": "சிறப்புப் பகுதி",
        "Register Worker": "பணியாளரைப் பதிவு செய்",
        "Admin Control Panel": "நிர்வாகி கட்டுப்பாட்டு மையம்",
        "Live Incident Map": "நேரடி சம்பவ வரைபடம்",
        "My Complaints": "எனது புகார்கள்",
        "Worker Dashboard": "பணியாளர் கட்டுப்பாட்டு மையம்",
        "My Tasks": "எனது பணிகள்",
        "No complaints submitted yet.": "இன்னும் புகார்கள் எதுவும் சமர்ப்பிக்கப்படவில்லை.",
        "Community Complaint Dashboard": "சமூக புகார் கட்டுப்பாட்டு மையம்",
        "Complaint Id": "புகார் அடையாளம்",
        "Category": "வகை",
        "Reported Area": "புகாரளிக்கப்பட்ட பகுதி",
        "Status": "நிலை",
        "Submitted On": "சமர்ப்பித்த தேதி",
        "Action": "செயல்",
        "Road Damage": "சாலை சேதம்",
        "Garbage Issue": "குப்பை சிக்கல்",
        "Street Light Failure": "தெரு விளக்கு பழுது",
        "Make Chennai Better Together": "சென்னையை ஒன்றாக மேம்படுத்துவோம்",
        "Make Chennai": "சென்னையை",
        "Better Together": "ஒன்றாக மேம்படுத்துவோம்",
        "Access your dashboard and track your complaints": "உங்கள் கட்டுப்பாட்டு மையத்தை அணுகி புகார்களின் நிலையைக் கண்காணிக்கவும்",
        "Ward-wise Breakdown": "வார்டு வாரியான விவரம்",
        "Ward-Based Complaint Heatmap": "வார்டு அடிப்படையிலான புகார் வரைபடம்",
        "Login successful! Redirecting to dashboard...": "உள்நுழைவு வெற்றிகரமாக முடிந்தது! கட்டுப்பாட்டு மையத்திற்கு மாற்றப்படுகிறது...",
        "Logging in...": "உள்நுழைந்து கொண்டிருக்கிறது...",
        "Search an area or landmark in Chennai": "சென்னையில் ஒரு பகுதி அல்லது அடையாள இடத்தைத் தேடுங்கள்",
        "Report an Issue": "சிக்கலைப் புகாரளி",
        "Your Name": "உங்கள் பெயர்",
        "Enter Ward Number (e.g., Ward 1, Ward 2, Ward 3)": "வார்டு எண்ணை உள்ளிடுங்கள் (எ.கா., வார்டு 1)",
        "Enter detailed address or landmark": "விரிவான முகவரி அல்லது அடையாள இடத்தை உள்ளிடுங்கள்",
        "Select Category": "வகையைத் தேர்ந்தெடுக்கவும்",
        "Other (Please Specify)": "மற்றவை (தயவுசெய்து குறிப்பிடவும்)",
        "Choose File": "கோப்பைத் தேர்வு செய்க",
        "No file chosen": "கோப்பு எதுவும் தேர்வு செய்யப்படவில்லை",
        "Enter your full name": "உங்கள் முழு பெயரை உள்ளிடுங்கள்",
        "yourname@example.com": "yourname@example.com",
        "Create password": "கடவுச்சொல்லை உருவாக்குங்கள்",
        "Re-enter password": "கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்",
        "Create a strong password": "வலுவான கடவுச்சொல்லை உருவாக்குங்கள்",
        "Create a password": "கடவுச்சொல்லை உருவாக்குங்கள்",
        "Enter worker's full name": "பணியாளரின் முழு பெயரை உள்ளிடுங்கள்",
        "worker@example.com": "worker@example.com",
        "Enter phone number": "தொலைபேசி எண்ணை உள்ளிடுங்கள்",
        "Admin ward (for example, Ward 10)": "நிர்வாகி வார்டு (எ.கா. வார்டு 10)",
        "Garbage Collection": "குப்பை சேகரிப்பு",
        "Street Light": "தெரு விளக்கு",
        "Water Supply": "குடிநீர் வழங்கல்",
        "Drainage": "வடிகால்",
        "Park Maintenance": "பூங்கா பராமரிப்பு",
        "General Maintenance": "பொது பராமரிப்பு",
        "Roads": "சாலைகள்",
        "Garbage": "குப்பை"
    }
};

const originalTextByNode = new WeakMap();

function applyLanguage(language) {
    const selected = language === "ta" ? "ta" : "en";
    localStorage.setItem("language", selected);
    document.documentElement.lang = selected;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
        const parent = node.parentElement;
        if (!parent || ["SCRIPT", "STYLE"].includes(parent.tagName)) return;
        const text = node.textContent.replace(/\s+/g, " ").trim();
        if (!text) return;

        if (!originalTextByNode.has(node)) originalTextByNode.set(node, text);
        const original = originalTextByNode.get(node);
        const translated = selected === "ta"
            ? (translations.ta[original] || original)
            : original;
        if (node.textContent !== translated) node.textContent = translated;
    });

    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(element => {
        if (!element.dataset.originalPlaceholder) {
            element.dataset.originalPlaceholder = element.placeholder;
        }
        const original = element.dataset.originalPlaceholder;
        const translated = selected === "ta"
            ? (translations.ta[original] || original)
            : original;
        if (element.placeholder !== translated) element.placeholder = translated;
    });
}

function addLanguageSwitcher() {
    if (document.getElementById("languageToggle")) return;

    const themeToggle = document.getElementById("themeToggle");
    if (!themeToggle) return;

    const select = document.createElement("select");
    select.id = "languageToggle";
    select.className = "language-toggle";
    select.setAttribute("aria-label", "Change language");
    select.innerHTML = '<option value="en">English</option><option value="ta">தமிழ்</option>';
    select.value = localStorage.getItem("language") || "en";
    select.addEventListener("change", event => applyLanguage(event.target.value));

    themeToggle.parentElement.insertBefore(select, themeToggle);
}

const languageStyles = document.createElement("style");
languageStyles.textContent = `
.language-toggle {
    height: 38px;
    max-width: 116px;
    padding: 0 8px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    background: var(--card-bg, #fff);
    color: inherit;
    font-size: 14px;
    font-family: inherit;
    cursor: pointer;
}
`;
document.head.appendChild(languageStyles);

document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const navbarLinks = navbar?.querySelector("nav");
    if (navbar && navbarLinks && !document.querySelector(".nav-mobile-toggle, .mobile-nav-toggle")) {
        const menuButton = document.createElement("button");
        menuButton.type = "button";
        menuButton.className = "mobile-nav-toggle";
        menuButton.setAttribute("aria-label", "Open menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';

        menuButton.addEventListener("click", () => {
            const open = navbarLinks.classList.toggle("mobile-open");
            menuButton.setAttribute("aria-expanded", String(open));
            menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
            menuButton.innerHTML = open
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        navbarLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navbarLinks.classList.remove("mobile-open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open menu");
                menuButton.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        navbar.appendChild(menuButton);
    }

    addLanguageSwitcher();
    applyLanguage(localStorage.getItem("language") || "en");

    let languageUpdateTimer;
    const observer = new MutationObserver(() => {
        clearTimeout(languageUpdateTimer);
        languageUpdateTimer = setTimeout(() => {
            applyLanguage(localStorage.getItem("language") || "en");
        }, 100);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
});
