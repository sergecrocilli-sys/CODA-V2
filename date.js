// CODA V2 — Prototype local avec mails fictifs.
// Objectif : valider l'expérience avant connexion future à Gmail / Outlook.

let state = {
    activity: null,
    activityOther: null,
    jobTitle: null,
    mailTypes: [],
    replyStyle: null,
    emails: [],
    currentEmailIndex: null
};

const SAMPLE_EMAILS = [
    {
        from: "patient1@cabinet-dentaire.fr",
        subject: "Demande de rendez-vous pour contrôle",
        body: "Bonjour Docteur,\n\nJe souhaiterais prendre rendez-vous pour un contrôle annuel courant mai si possible.\nPouvez-vous me proposer des créneaux ?\n\nCordialement,\nJean Dupont"
    },
    {
        from: "fournisseur@dental-supplies.com",
        subject: "Facture et conditions de règlement",
        body: "Bonjour,\n\nVeuillez trouver ci-joint la facture du mois de mars.\nMerci de nous confirmer la bonne réception.\n\nCordialement,\nService comptabilité"
    },
    {
        from: "spam@random-marketing.com",
        subject: "Gagnez 10 000€ en 3 jours !!!",
        body: "Salut,\n\nC'est incroyable putain, tu dois absolument voir ça !!!\nClique vite sur ce lien pour profiter de l'offre.\n\nA+"
    },
    {
        from: "urgence@patient.fr",
        subject: "Douleur dentaire très forte",
        body: "Bonjour Docteur,\n\nJe souffre d'une douleur très intense sur une molaire depuis hier soir.\nEst-il possible d'avoir un rendez-vous en urgence ?\n\nMerci beaucoup,\nMarie"
    },
    {
        from: "compta@cabinet-expert.fr",
        subject: "Relance facture en attente",
        body: "Bonjour,\n\nNous revenons vers vous concernant la facture n°2024-118 toujours en attente de règlement.\nPouvez-vous nous indiquer la date de paiement prévue ?\n\nCordialement,\nService comptable"
    }
];

function goTo(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function saveActivity() {
    const activitySelect = document.getElementById("activity-select");
    const activityOtherInput = document.getElementById("activity-other");
    const jobTitleInput = document.getElementById("job-title");

    const activity = activitySelect.value || null;
    const activityOther = activity === "autre" ? (activityOtherInput.value.trim() || null) : null;
    const jobTitle = jobTitleInput.value.trim() || null;

    state.activity = activity;
    state.activityOther = activityOther;
    state.jobTitle = jobTitle;

    localStorage.setItem("coda_activity", activity || "");
    localStorage.setItem("coda_activity_other", activityOther || "");
    localStorage.setItem("coda_job_title", jobTitle || "");

    goTo("screen-types");
}

function saveTypes() {
    const checkboxes = document.querySelectorAll("#screen-types input[type='checkbox']");
    const selected = [];

    checkboxes.forEach(cb => {
        if (cb.checked) selected.push(cb.value);
    });

    state.mailTypes = selected;
    localStorage.setItem("coda_mail_types", JSON.stringify(selected));

    goTo("screen-style");
}

function saveStyle() {
    const radios = document.querySelectorAll("input[name='reply-style']");
    let selected = "chaleureux";

    radios.forEach(r => {
        if (r.checked) selected = r.value;
    });

    state.replyStyle = selected;
    localStorage.setItem("coda_reply_style", selected || "");

    loadEmails();
    renderEmailList();
    goTo("screen-inbox");
}

function loadEmails() {
    state.emails = SAMPLE_EMAILS.map((m, index) => ({ ...m, index }));
}

function isProfessionalEmail(mail) {
    const politeWords = ["bonjour", "cordialement", "madame", "monsieur", "merci", "bien à vous", "veuillez"];
    const rudeWords = ["putain", "merde", "bordel", "connard", "salope"];
    const spamSignals = ["gagnez", "clique vite", "incroyable", "10 000"];

    const body = (mail.body || "").toLowerCase();
    const subject = (mail.subject || "").toLowerCase();
    const fullText = subject + " " + body;

    const hasPoliteness = politeWords.some(w => fullText.includes(w));
    const hasRudeness = rudeWords.some(w => fullText.includes(w));
    const hasSpamSignal = spamSignals.some(w => fullText.includes(w));

    return hasPoliteness && !hasRudeness && !hasSpamSignal;
}

function getMailCategory(mail) {
    const subject = (mail.subject || "").toLowerCase();
    const body = (mail.body || "").toLowerCase();
    const fullText = subject + " " + body;

    if (!isProfessionalEmail(mail)) return "Non pertinent";
    if (fullText.includes("urgence") || fullText.includes("douleur")) return "Prioritaire";
    if (fullText.includes("facture") || fullText.includes("règlement") || fullText.includes("comptabilité")) return "Facturation";
    if (fullText.includes("rendez-vous") || fullText.includes("rendez vous")) return "Rendez-vous";
    if (fullText.includes("devis")) return "Devis";
    return "Professionnel";
}

function generateReply(mail) {
    const style = state.replyStyle || "chaleureux";
    const jobTitle = state.jobTitle;
    const activityLabel = state.activityOther || mapActivityLabel(state.activity);

    let intro = "Bonjour,\n\n";
    let body = "";
    let closing = "\n\nCordialement,\n";

    if (style === "formel") {
        intro = "Madame, Monsieur,\n\n";
        closing = "\n\nVeuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n";
    } else if (style === "concis") {
        intro = "Bonjour,\n\n";
        closing = "\n\nCordialement,\n";
    }

    const subject = (mail.subject || "").toLowerCase();
    const mailBody = (mail.body || "").toLowerCase();

    if (subject.includes("rendez-vous") || subject.includes("rendez vous")) {
        body = "Merci pour votre message. Je vous propose de convenir ensemble d'un créneau adapté.\n";
    } else if (subject.includes("devis")) {
        body = "Merci pour votre demande de devis. Je vais analyser votre besoin et vous transmettre une proposition détaillée.\n";
    } else if (subject.includes("facture") || subject.includes("comptabilité") || mailBody.includes("règlement")) {
        body = "Merci pour votre envoi. Je prends bonne note des éléments de facturation et reviens vers vous si nécessaire.\n";
    } else if (subject.includes("urgence") || subject.includes("douleur") || mailBody.includes("douleur")) {
        body = "Je prends bien en compte le caractère urgent de votre demande. Nous allons trouver une solution dans les meilleurs délais.\n";
    } else {
        body = "Merci pour votre message. Je prends bonne note de votre demande et reviens vers vous rapidement avec les informations nécessaires.\n";
    }

    let signature = "Serge Crocilli";

    if (jobTitle || activityLabel) {
        signature += "\n";
        if (jobTitle) signature += jobTitle;
        if (jobTitle && activityLabel) signature += " – ";
        if (activityLabel) signature += activityLabel;
    }

    return (intro + body + closing + signature).trim();
}

function mapActivityLabel(activity) {
    switch (activity) {
        case "santé": return "Profession de santé";
        case "industrie": return "Industrie / Agroalimentaire";
        case "services": return "Services";
        case "commerce": return "Commerce";
        default: return "";
    }
}

function renderKpis() {
    const total = state.emails.length;
    const pro = state.emails.filter(isProfessionalEmail).length;
    const nonPro = total - pro;

    setText("kpi-total", total);
    setText("kpi-pro", pro);
    setText("kpi-non-pro", nonPro);
    setText("kpi-replies", pro);
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function renderEmailList() {
    const container = document.getElementById("email-list");
    if (!container) return;

    renderKpis();
    container.innerHTML = "";

    if (!state.emails || state.emails.length === 0) {
        container.innerHTML = "<p>Aucun mail à afficher pour le moment.</p>";
        return;
    }

    state.emails.forEach((mail, index) => {
        const isPro = isProfessionalEmail(mail);
        const category = getMailCategory(mail);

        const item = document.createElement("div");
        item.className = "email-item";
        item.onclick = () => openEmailDetail(index);

        const header = document.createElement("div");
        header.className = "email-item-header";

        const titleBlock = document.createElement("div");

        const subjectEl = document.createElement("div");
        subjectEl.className = "email-subject";
        subjectEl.textContent = mail.subject || "(Sans objet)";

        const fromEl = document.createElement("div");
        fromEl.className = "email-from";
        fromEl.textContent = mail.from;

        titleBlock.appendChild(subjectEl);
        titleBlock.appendChild(fromEl);

        const badge = document.createElement("span");
        badge.className = getBadgeClass(category, isPro);
        badge.textContent = category;

        header.appendChild(titleBlock);
        header.appendChild(badge);

        const previewEl = document.createElement("div");
        previewEl.className = "email-preview";
        previewEl.textContent = (mail.body || "").replace(/\s+/g, " ").slice(0, 170);

        item.appendChild(header);
        item.appendChild(previewEl);

        if (isPro) {
            const replyBadge = document.createElement("span");
            replyBadge.className = "email-badge";
            replyBadge.textContent = "Réponse suggérée";
            replyBadge.style.width = "fit-content";
            item.appendChild(replyBadge);
        }

        container.appendChild(item);
    });
}

function getBadgeClass(category, isPro) {
    if (!isPro) return "email-badge non-pro";
    if (category === "Prioritaire") return "email-badge priority";
    return "email-badge";
}

function openEmailDetail(index) {
    const mail = state.emails[index];
    if (!mail) return;

    state.currentEmailIndex = index;

    const category = getMailCategory(mail);
    const isPro = isProfessionalEmail(mail);

    setText("detail-subject", mail.subject || "(Sans objet)");
    setText("detail-from", "De : " + mail.from);
    setText("detail-body", mail.body || "");

    const badge = document.getElementById("detail-badge");
    if (badge) {
        badge.textContent = category;
        badge.className = getBadgeClass(category, isPro);
    }

    const reply = isPro
        ? generateReply(mail)
        : "Aucune réponse suggérée : ce message semble non pertinent ou non professionnel.";

    const replyEl = document.getElementById("detail-reply");
    if (replyEl) replyEl.value = reply;

    setText("copy-status", "");
    goTo("screen-mail-detail");
}

function copyReply() {
    const textarea = document.getElementById("detail-reply");
    const status = document.getElementById("copy-status");
    if (!textarea) return;

    navigator.clipboard.writeText(textarea.value)
        .then(() => {
            if (status) status.textContent = "Réponse copiée. Vous pouvez maintenant l’adapter avant envoi.";
        })
        .catch(() => {
            textarea.select();
            document.execCommand("copy");
            if (status) status.textContent = "Réponse copiée.";
        });
}

function resetOnboarding() {
    localStorage.removeItem("coda_activity");
    localStorage.removeItem("coda_activity_other");
    localStorage.removeItem("coda_job_title");
    localStorage.removeItem("coda_mail_types");
    localStorage.removeItem("coda_reply_style");

    state = {
        activity: null,
        activityOther: null,
        jobTitle: null,
        mailTypes: [],
        replyStyle: null,
        emails: [],
        currentEmailIndex: null
    };

    const activitySelect = document.getElementById("activity-select");
    const activityOther = document.getElementById("activity-other");
    const jobTitle = document.getElementById("job-title");

    if (activitySelect) activitySelect.value = "";
    if (activityOther) activityOther.value = "";
    if (jobTitle) jobTitle.value = "";

    document.querySelectorAll("#screen-types input[type='checkbox']").forEach(cb => cb.checked = false);
    document.querySelectorAll("input[name='reply-style']").forEach(r => r.checked = r.value === "chaleureux");

    goTo("screen-splash");
}

function setupActivityOtherToggle() {
    const select = document.getElementById("activity-select");
    const otherGroup = document.getElementById("activity-other-group");

    if (!select || !otherGroup) return;

    select.addEventListener("change", () => {
        otherGroup.style.display = select.value === "autre" ? "block" : "none";
    });
}

function restoreLocalData() {
    state.activity = localStorage.getItem("coda_activity") || null;
    state.activityOther = localStorage.getItem("coda_activity_other") || null;
    state.jobTitle = localStorage.getItem("coda_job_title") || null;
    state.replyStyle = localStorage.getItem("coda_reply_style") || null;

    try {
        state.mailTypes = JSON.parse(localStorage.getItem("coda_mail_types") || "[]");
    } catch {
        state.mailTypes = [];
    }
}

function init() {
    setupActivityOtherToggle();
    restoreLocalData();

    if (window.CODA_DATE && typeof window.CODA_DATE.renderTodayLabel === "function") {
        window.CODA_DATE.renderTodayLabel("today-label");
    }
}

document.addEventListener("DOMContentLoaded", init);
