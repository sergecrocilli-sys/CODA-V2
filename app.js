:root {
    --bg-app: #0B1220;
    --bg-card: #111827;
    --bg-surface: #172033;
    --blue: #2563EB;
    --blue-light: #60A5FA;
    --green: #22C55E;
    --orange: #F59E0B;
    --red: #EF4444;
    --text-primary: #F9FAFB;
    --text-secondary: #9CA3AF;
    --border: #253047;
    --shadow: rgba(0, 0, 0, 0.28);
}

*,
*::before,
*::after {
    box-sizing: border-box;
}

html, body {
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
    background:
        radial-gradient(circle at top left, rgba(37, 99, 235, 0.18), transparent 28rem),
        radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.08), transparent 24rem),
        var(--bg-app);
    color: var(--text-primary);
    -webkit-font-smoothing: antialiased;
}

button,
input,
select,
textarea {
    font-family: inherit;
}

button {
    cursor: pointer;
    border: none;
    outline: none;
}

.screen {
    display: none;
    min-height: 100vh;
    padding: 18px;
}

.screen.active {
    display: block;
}

.screen-inner {
    max-width: 520px;
    margin: 0 auto;
    padding: 34px 18px 42px;
}

.screen-inner.wide {
    max-width: 900px;
}

.hero-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.brand-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 22px;
}

.brand-row.compact {
    margin-bottom: 28px;
}

.logo-mark {
    width: 64px;
    height: 64px;
    border-radius: 18px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #1f5fa8, var(--blue));
    color: white;
    font-size: 2.2rem;
    font-weight: 300;
    line-height: 1;
    box-shadow: 0 14px 34px rgba(37, 99, 235, 0.28);
    position: relative;
}

.logo-mark::before,
.logo-mark::after {
    content: "";
    position: absolute;
    width: 28px;
    height: 7px;
    right: 9px;
    background: linear-gradient(135deg, #1f5fa8, var(--blue));
}

.logo-mark::before {
    top: 18px;
}

.logo-mark::after {
    bottom: 18px;
}

.logo-mark.small {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    font-size: 1.6rem;
}

.logo-mark.small::before,
.logo-mark.small::after {
    width: 20px;
    height: 5px;
    right: 6px;
}

.logo-mark.small::before {
    top: 13px;
}

.logo-mark.small::after {
    bottom: 13px;
}

.brand-name {
    font-size: 1.55rem;
    font-weight: 800;
    letter-spacing: 0.1em;
}

.brand-name.small-text {
    font-size: 1rem;
}

.brand-subtitle {
    color: var(--text-secondary);
    font-size: 0.83rem;
}

.hero-card,
.mail-detail,
.reply-card,
.kpi-card,
.email-item,
.sidebar,
.main-panel {
    background: rgba(17, 24, 39, 0.92);
    border: 1px solid var(--border);
    box-shadow: 0 22px 60px var(--shadow);
}

.hero-card {
    border-radius: 32px;
    padding: 30px;
}

.eyebrow,
.step-pill {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 6px 11px;
    border-radius: 999px;
    border: 1px solid rgba(96, 165, 250, 0.34);
    background: rgba(37, 99, 235, 0.12);
    color: var(--blue-light);
    font-size: 0.78rem;
    font-weight: 700;
    margin-bottom: 16px;
}

h1, h2, h3 {
    margin: 0 0 16px;
    font-weight: 700;
    line-height: 1.12;
}

h1 {
    font-size: clamp(2rem, 5vw, 3.2rem);
}

h2 {
    font-size: 1.55rem;
}

h3 {
    font-size: 1.15rem;
}

.hero-text,
.helper-text,
.subtitle {
    margin: 0 0 22px;
    color: var(--text-secondary);
    line-height: 1.55;
    font-size: 0.96rem;
}

.subtitle.small,
.helper-text.small {
    font-size: 0.82rem;
}

.trust-note {
    color: var(--text-secondary);
    font-size: 0.88rem;
    margin: 22px 0;
}

.feature-list {
    display: grid;
    gap: 12px;
    margin-top: 22px;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--text-primary);
    font-weight: 500;
}

.feature-dot {
    width: 13px;
    height: 13px;
    border-radius: 999px;
}

.feature-dot.blue { background: var(--blue-light); }
.feature-dot.orange { background: var(--orange); }
.feature-dot.green { background: var(--green); }

.primary-btn {
    background: var(--blue);
    color: var(--text-primary);
    padding: 13px 20px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.96rem;
    border: 1px solid rgba(96, 165, 250, 0.34);
    transition: background 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease;
}

.primary-btn:hover {
    background: #1d4ed8;
    box-shadow: 0 12px 28px rgba(37, 99, 235, 0.36);
    transform: translateY(-1px);
}

.primary-btn:active {
    transform: translateY(0);
    box-shadow: none;
}

.full-width {
    width: 100%;
    text-align: center;
}

.secondary-btn {
    background: transparent;
    color: var(--text-secondary);
    padding: 9px 14px;
    border-radius: 999px;
    border: 1px solid var(--border);
    font-size: 0.84rem;
    transition: border-color 0.15s ease, color 0.15s ease;
}

.secondary-btn:hover {
    color: var(--text-primary);
    border-color: var(--blue-light);
}

.secondary-btn.small {
    padding: 7px 11px;
    font-size: 0.78rem;
}

.back-btn {
    background: transparent;
    color: var(--text-primary);
    padding: 4px 0;
    margin-bottom: 18px;
    font-size: 0.92rem;
}

.field-group {
    margin-bottom: 16px;
}

.field-label {
    display: block;
    margin-bottom: 7px;
    font-size: 0.84rem;
    color: var(--text-secondary);
    font-weight: 600;
}

.field-control {
    width: 100%;
    padding: 12px 13px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: #080f1e;
    color: var(--text-primary);
    font-size: 0.95rem;
}

.field-control::placeholder {
    color: #6b7280;
}

.field-control:focus,
.reply-textarea:focus {
    outline: 2px solid rgba(96, 165, 250, 0.75);
    outline-offset: 2px;
}

.checkbox-group,
.radio-group {
    display: flex;
    flex-direction: column;
    gap: 11px;
    margin: 16px 0 24px;
}

.checkbox-item,
.radio-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px 13px;
    border-radius: 16px;
    border: 1px solid var(--border);
    background: rgba(8, 15, 30, 0.9);
    font-size: 0.91rem;
    line-height: 1.45;
}

.checkbox-item input,
.radio-item input {
    margin-top: 3px;
    accent-color: var(--blue);
}

.app-shell {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    gap: 20px;
    max-width: 1180px;
    margin: 0 auto;
    padding: 22px 0;
}

.sidebar {
    border-radius: 28px;
    padding: 22px;
    height: fit-content;
    position: sticky;
    top: 20px;
}

.nav-list {
    display: grid;
    gap: 10px;
    margin-bottom: 26px;
}

.nav-item {
    width: 100%;
    text-align: left;
    padding: 12px 13px;
    border-radius: 14px;
    color: var(--text-secondary);
    background: transparent;
}

.nav-item.active {
    color: var(--text-primary);
    background: var(--bg-surface);
    border: 1px solid var(--border);
}

.nav-item:disabled {
    cursor: not-allowed;
    opacity: 0.54;
}

.main-panel {
    border-radius: 34px;
    padding: 28px;
}

.inbox-header {
    display: flex;
    justify-content: space-between;
    gap: 14px;
    margin-bottom: 18px;
}

.kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 20px;
}

.kpi-card {
    border-radius: 20px;
    padding: 16px;
    background: var(--bg-surface);
    box-shadow: none;
}

.kpi-card strong {
    display: block;
    font-size: 1.8rem;
    color: var(--blue-light);
    margin-bottom: 3px;
}

.kpi-card span {
    color: var(--text-secondary);
    font-size: 0.78rem;
}

.email-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.email-item {
    padding: 15px;
    border-radius: 20px;
    background: #080f1e;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-shadow: none;
    transition: border-color 0.15s ease, transform 0.1s ease, background 0.15s ease;
}

.email-item:hover {
    border-color: rgba(96, 165, 250, 0.55);
    transform: translateY(-1px);
    background: #0c1426;
}

.email-item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
}

.email-from {
    font-size: 0.82rem;
    color: var(--text-secondary);
}

.email-subject {
    font-size: 0.98rem;
    font-weight: 700;
}

.email-preview {
    font-size: 0.84rem;
    color: var(--text-secondary);
    line-height: 1.45;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

.email-badge {
    white-space: nowrap;
    font-size: 0.72rem;
    padding: 5px 9px;
    border-radius: 999px;
    border: 1px solid rgba(34, 197, 94, 0.55);
    color: #bbf7d0;
    background: rgba(34, 197, 94, 0.12);
    font-weight: 700;
}

.email-badge.priority {
    border-color: rgba(245, 158, 11, 0.65);
    color: #fde68a;
    background: rgba(245, 158, 11, 0.12);
}

.email-badge.non-pro {
    border-color: rgba(239, 68, 68, 0.65);
    color: #fecaca;
    background: rgba(239, 68, 68, 0.12);
}

.mail-detail,
.reply-card {
    border-radius: 26px;
    padding: 20px;
    margin-bottom: 18px;
}

.mail-detail-top,
.reply-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 12px;
}

.mail-meta {
    color: var(--text-secondary);
    font-size: 0.85rem;
    margin: 0 0 8px;
}

.mail-body {
    white-space: pre-wrap;
    line-height: 1.58;
    color: #dbe4f0;
}

.reply-textarea {
    width: 100%;
    padding: 13px;
    border-radius: 16px;
    border: 1px solid var(--border);
    background: #080f1e;
    color: var(--text-primary);
    font-size: 0.92rem;
    line-height: 1.55;
    resize: vertical;
}

#copy-status {
    margin-top: 10px;
    margin-bottom: 0;
}

@media (max-width: 860px) {
    .app-shell {
        grid-template-columns: 1fr;
        padding: 0;
    }

    .sidebar {
        position: static;
    }

    .nav-list {
        display: none;
    }

    .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .main-panel {
        padding: 22px;
    }
}

@media (max-width: 520px) {
    .screen {
        padding: 12px;
    }

    .hero-card {
        padding: 22px;
        border-radius: 26px;
    }

    .screen-inner {
        padding-left: 4px;
        padding-right: 4px;
    }

    .kpi-grid {
        grid-template-columns: 1fr;
    }

    .mail-detail-top,
    .reply-header,
    .email-item-header {
        flex-direction: column;
        align-items: flex-start;
    }
}
