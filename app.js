// ============================
// PROJECT DATA (drives the project modal)
// Every figure here matches the resume and its source documents.
// ============================

const SPRINGER_URL = 'https://link.springer.com/chapter/10.1007/978-3-032-13119-5_3';

const projectData = {
    'wind': {
        tag: '[PROJ-001]',
        name: 'Wind Power Forecasting',
        subtitle: 'Time-series foundation models vs. from-scratch transformers · UMD Deep Learning, Fall 2026',
        img: './assets/img/wind-forecasting.webp',
        alt: 'Chart of validation error at the 10-hour horizon: from-scratch PatchTST and LSTM improve with more training history and finish below zero-shot Chronos-T5',
        tags: ['PyTorch', 'Chronos-T5', 'PatchTST', 'LoRA / PEFT', 'PyTorch DDP', 'Slurm HPC'],
        problem: 'Can a pretrained time-series foundation model forecast the power output of a wind farm it has never seen better than small models trained on that farm\'s own history? Tested on 4.7M+ real ten-minute SCADA records from 134 turbines (SDWPF, Baidu KDD Cup 2022), forecasting 1 hour to 10+ hours ahead.',
        built: [
            'Reproduced the PatchTST transformer from its paper in PyTorch, matching published ETTh1 errors within 0.5% across 4 horizons',
            'Fine-tuned Amazon\'s Chronos-T5 (46M and 201M parameters) with full-parameter training and with LoRA via Hugging Face PEFT, training only 1.28% of weights',
            'Built a checksummed Parquet data pipeline with a validity mask, and a leakage-free evaluation that scores every model on the same 39,396 forecasts',
            'Designed a non-crossing quantile head for probabilistic (decile) forecasts',
            'Ran a 46-job experiment grid on UMD\'s Zaratan HPC cluster with Slurm and V100 GPUs, and scaled fine-tuning across 4 GPUs with PyTorch DDP'
        ],
        results: [
            'From-scratch PatchTST beat zero-shot Chronos by 10% on 10-hour validation forecasts',
            'Fine-tuning improved Chronos by up to 5.2% over zero-shot on the test period',
            'Pretraining alone cut 1-hour forecast error by 62% against a random-initialization control',
            'Multi-GPU training cut wall-clock training time by 62%; the full grid used 107.8 service units, about half the projected budget',
            'Every ranking checked with 3 seeds, 3 held-out periods and a 1,000-resample paired bootstrap'
        ],
        github: '', // TODO: add the repository URL; the GitHub button stays hidden until this is set
        live: ''
    },
    'pneumonia': {
        tag: '[PROJ-002]',
        name: 'Pneumonia Detection',
        subtitle: 'Semi-supervised learning with SimCLRv2 and knowledge distillation · published in Springer',
        img: './assets/img/pneumonia-pipeline.webp',
        alt: 'Four-stage pipeline: SimCLRv2 pretraining, classifier training, encoder fine-tuning at 95% accuracy, and distillation into a MobileNetV2 student at 87%',
        tags: ['PyTorch', 'SimCLRv2', 'ResNet50', 'MobileNetV2', 'Knowledge Distillation'],
        problem: 'Labeled medical images are scarce and expensive to produce, and existing chest X-ray datasets carry bias. The goal was near-baseline accuracy with far fewer labels.',
        built: [
            'Assembled a new, balanced 9,243-image chest X-ray dataset from multiple public sources',
            'Stage 1: SimCLRv2 self-supervised contrastive pretraining of a ResNet50 encoder on unlabeled X-rays',
            'Stages 2 and 3: staged classifier training, then fine-tuning of the full encoder',
            'Stage 4: knowledge distillation into a lightweight MobileNetV2 student'
        ],
        results: [
            '95% accuracy for the fine-tuned encoder, and 87% for the distilled MobileNetV2 student',
            'Near-baseline accuracy with significantly fewer labeled samples, benchmarked against an FA-Net attention model and a CNN/ViT ensemble',
            'Published as a co-authored chapter in Springer\'s Studies in Systems, Decision and Control, vol. 649 (2026)'
        ],
        github: 'https://github.com/tanmay271/Semi-supervised-pneumonia-detection-using-Deep-Learning',
        paper: SPRINGER_URL
    },
    'wren': {
        tag: '[PROJ-003]',
        name: 'Wren',
        subtitle: 'RAG chatbot for HR policy Q&A',
        img: './assets/img/wren-rag.webp',
        alt: 'Wren RAG pipeline: policy PDF, chunking and FastEmbed embeddings, ChromaDB, top-3 retrieval with LlamaIndex, and a Claude answer that cites its source page',
        tags: ['RAG', 'LlamaIndex', 'ChromaDB', 'FastEmbed', 'Claude API', 'Streamlit'],
        problem: 'HR policy answers are scattered across long documents, and generic chatbots can confidently invent policy that does not exist.',
        built: [
            'A full RAG stack: chunking, FastEmbed embeddings, a ChromaDB vector store and LlamaIndex orchestration',
            'Retrieves the top-3 semantically relevant passages for each question and passes only those to Claude',
            'Every answer cites the exact source page it came from'
        ],
        results: [
            'Every answer is grounded in, and traceable to, the policy text',
            'Deployed as a live Streamlit app with a preloaded sample handbook'
        ],
        github: 'https://github.com/tanmay271/wren',
        live: 'https://wren-ai.streamlit.app'
    },
    'vigil': {
        tag: '[PROJ-004]',
        name: 'Vigil',
        subtitle: 'Serverless patient vital-signs monitoring on AWS · UMD Cloud Computing, Fall 2026',
        img: './assets/img/vigil-architecture.webp',
        alt: 'Vigil architecture: simulator, API Gateway, ingest and API Lambdas, DynamoDB, a React dashboard on S3 and CloudFront, and Cognito sign-in',
        tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'AWS SAM', 'React'],
        problem: 'Clinical staff monitoring several patients need abnormal vital signs surfaced within seconds, plus a record of which alerts were seen and acted on. I led a 6-engineer team, created the repository and owned the infrastructure-as-code template.',
        built: [
            'API Gateway, two AWS Lambda functions and DynamoDB, with a React dashboard on S3 and CloudFront that refreshes every 3 seconds behind Amazon Cognito sign-in',
            'One AWS SAM template parameterized by environment, giving every developer an isolated copy of the stack plus a frozen demo stack',
            'A DynamoDB model of 3 tables and 2 GSIs; conditional writes and transactions so duplicate, out-of-order and late readings never raise a second alert',
            'An alert engine with 5 threshold rules, debounce, and an acknowledge-and-resolve lifecycle',
            'Cognito JWT auth on dashboard routes, SigV4 signing on ingestion, prefix-scoped IAM per developer, and GitHub Actions CI'
        ],
        results: [
            '7 isolated stacks (6 developer, 1 demo) from one template, at zero idle cost',
            'No public write path into the database',
            'All patient data is synthetic, generated by the project\'s simulator. Educational prototype, not a medical device.'
        ],
        github: '', // TODO: add the repository URL; the GitHub button stays hidden until this is set
        live: ''
    },
    'threshold': {
        tag: '[PROJ-005]',
        name: 'Threshold',
        subtitle: 'AI onboarding document generator',
        img: './screenshots/threshold.jpg',
        alt: 'Threshold onboarding document generator app screenshot',
        tags: ['Claude API', 'asyncio', 'Streamlit', 'ReportLab'],
        problem: 'New-hire onboarding paperwork is assembled by hand for each role and country, and country-specific compliance requirements are easy to miss.',
        built: [
            'Runs 5 concurrent Claude API calls with asyncio to write a welcome email, a 30-60-90 day plan, a compliance checklist, a first-week schedule and a manager briefing',
            'Built-in compliance logic for the US (ITAR/EAR), Germany (GDPR) and Singapore (MOM/CPF)',
            'Compiles everything into one branded PDF with ReportLab'
        ],
        results: [
            'A multi-document, multi-stakeholder process becomes a single generation step that finishes in under 30 seconds'
        ],
        github: 'https://github.com/tanmay271/threshold',
        live: 'https://threshold-hr.streamlit.app'
    },
    'lumen': {
        tag: '[PROJ-006]',
        name: 'Lumen',
        subtitle: 'AI-narrated workforce analytics dashboard',
        img: './screenshots/lumen.jpg',
        alt: 'Lumen AI-narrated workforce analytics dashboard app screenshot',
        tags: ['Streamlit', 'Plotly', 'Claude API', 'Pandas'],
        problem: 'Workforce dashboards show numbers but leave interpretation to the viewer, which slows down how stakeholders act on people-analytics data.',
        built: [
            'A multi-page Streamlit and Plotly dashboard over synthetic workforce data: headcount, hiring pipeline and CHIPS Act tracking for a semiconductor manufacturer',
            'A Claude-generated "AI Insights" narration on every page',
            'Natural-language Q&A directly over the underlying data'
        ],
        results: [
            'A non-technical stakeholder gets the "so what" without reading raw charts'
        ],
        github: 'https://github.com/tanmay271/lumen',
        live: 'https://lumen-hr.streamlit.app'
    }
};

// ============================
// PROJECT MODAL
// ============================

const projectModalOverlay = document.getElementById('projectModalOverlay');
const projectModalContent = document.getElementById('projectModalContent');
const projectModalClose = document.getElementById('projectModalClose');
let lastFocusedElement = null;

function listHTML(items) {
    return `<ul class="hud-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
}

function openProjectModal(key) {
    const data = projectData[key];
    if (!data) return;

    const buttons = [];
    if (data.paper) buttons.push(`<a href="${data.paper}" target="_blank" rel="noopener" class="btn btn-primary">Read the paper</a>`);
    if (data.live) buttons.push(`<a href="${data.live}" target="_blank" rel="noopener" class="btn btn-primary">Live Demo</a>`);
    if (data.github) buttons.push(`<a href="${data.github}" target="_blank" rel="noopener" class="btn btn-secondary">GitHub</a>`);
    const wakeNote = data.live
        ? '<p class="modal-note">Hosted on Streamlit Community Cloud. If the app has been idle, it can take about 30 seconds to wake up.</p>'
        : '';

    projectModalContent.innerHTML = `
        <div class="project-modal-header">
            <span class="hud-tag">${data.tag}</span>
            <h2 id="projectModalTitle">${data.name}</h2>
            ${data.subtitle ? `<p class="project-modal-subtitle">${data.subtitle}</p>` : ''}
        </div>
        <div class="tag-row">
            ${data.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <img class="project-modal-img" src="${data.img}" alt="${data.alt}">
        <div class="project-modal-section">
            <span class="hud-label">&#9660; PROBLEM</span>
            <p>${data.problem}</p>
        </div>
        <div class="project-modal-section">
            <span class="hud-label">&#9660; WHAT I BUILT</span>
            ${listHTML(data.built)}
        </div>
        <div class="project-modal-section">
            <span class="hud-label">&#9660; RESULTS</span>
            ${listHTML(data.results)}
        </div>
        ${buttons.length ? `<div class="project-btn-row">${buttons.join('')}</div>` : ''}
        ${wakeNote}
    `;

    lastFocusedElement = document.activeElement;
    projectModalOverlay.hidden = false;
    projectModalOverlay.querySelector('.project-modal').scrollTop = 0;
    projectModalClose.focus();
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModalOverlay.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
}

function attachProjectCardListeners() {
    document.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('click', function () {
            openProjectModal(card.dataset.project);
        });
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(card.dataset.project);
            }
        });
    });
}

projectModalClose.addEventListener('click', closeProjectModal);
projectModalOverlay.addEventListener('click', function (e) {
    if (e.target === projectModalOverlay) closeProjectModal();
});
document.addEventListener('keydown', function (e) {
    if (projectModalOverlay.hidden) return;
    if (e.key === 'Escape') {
        closeProjectModal();
        return;
    }
    // Keep keyboard focus inside the open dialog
    if (e.key === 'Tab') {
        const focusable = projectModalOverlay.querySelectorAll('a[href], button:not([disabled])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

// ============================
// TYPEWRITER (Home title)
// ============================

function runTypewriter() {
    const titleEl = document.getElementById('typedTitle');
    const cursorEl = document.getElementById('typeCursor');
    const revealEls = ['heroTagline', 'heroAvailability', 'heroChips', 'heroButtons']
        .map(id => document.getElementById(id));
    const fullText = 'AI Engineer';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function revealRest() {
        revealEls.forEach(el => el.classList.add('visible'));
    }

    if (reducedMotion) {
        titleEl.textContent = fullText;
        cursorEl.style.display = 'none';
        revealRest();
        return;
    }

    let i = 0;
    (function typeChar() {
        if (i <= fullText.length) {
            titleEl.textContent = fullText.slice(0, i);
            i++;
            setTimeout(typeChar, 70);
        } else {
            cursorEl.classList.add('blink');
            revealRest();
        }
    })();
}

// ============================
// SCROLLSPY + SECTION REVEAL
// ============================

function setupScrollSpy() {
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    // Watch a thin band in the middle of the viewport: whichever section
    // overlaps it is "in view", however tall the section is.
    const spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(function (link) {
                    const active = link.dataset.section === id;
                    link.classList.toggle('active', active);
                    if (active) {
                        link.setAttribute('aria-current', 'true');
                        // keep the active item visible in the scrollable mobile nav
                        const list = link.closest('ul');
                        if (list && list.scrollWidth > list.clientWidth) {
                            list.scrollTo({ left: Math.max(0, link.offsetLeft - 60), behavior: 'smooth' });
                        }
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            }
        });
    }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' });

    sections.forEach(function (section) {
        spyObserver.observe(section);
    });
}

function setupRevealOnScroll() {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

    revealEls.forEach(function (el) {
        revealObserver.observe(el);
    });
}

// ============================
// INIT
// ============================

document.addEventListener('DOMContentLoaded', function () {
    attachProjectCardListeners();
    setupScrollSpy();
    setupRevealOnScroll();
    runTypewriter();
});
