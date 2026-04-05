/**
 * Full automation syllabus: Python foundations → Playwright → framework → CI/CD → API/DB → advanced → capstone.
 * Each entry = one scheduled lesson (aligned to calendar day from course start).
 */
window.PLAYWRIGHT_CURRICULUM = [
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Environment & automation basics",
    focus: "Understand what automation testing is, why Python fits, and how to run scripts reliably.",
    tasks: [
      "Summarize automation vs manual testing and typical industry expectations (coverage, CI, reporting)",
      "List reasons Python is common for test automation (libraries, readability, community)",
      "Install Python and configure an IDE (VS Code / PyCharm); create a venv for projects",
      "Run a .py file from the terminal and trace execution order (top to bottom, main, imports)",
    ],
    links: [
      { label: "Python.org · Beginners", href: "https://wiki.python.org/moin/BeginnersGuide" },
      { label: "Python · venv", href: "https://docs.python.org/3/library/venv.html" },
    ],
  },
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Variables, data types & operators",
    focus: "Represent test data and conditions with correct types and expressions.",
    tasks: [
      "Practice int, float, str, bool; string formatting (f-strings)",
      "Use comparison and logical operators for assertions you’ll later mirror in tests",
      "Experiment with collections you’ll use for data: list, dict, tuple basics",
    ],
    links: [{ label: "Python · Built-in types", href: "https://docs.python.org/3/library/stdtypes.html" }],
  },
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Conditionals & validation logic",
    focus: "Model pass/fail decisions the same way tests branch on outcomes.",
    tasks: [
      "Write if / elif / else for input validation scenarios",
      "Combine conditions without deep nesting (early returns, boolean helpers)",
      "Sketch how UI checks map to conditional checks in code",
    ],
    links: [{ label: "Python tutorial · if", href: "https://docs.python.org/3/tutorial/controlflow.html" }],
  },
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Loops & iteration",
    focus: "Repeat actions over test data sets — foundation for data-driven tests.",
    tasks: [
      "Use for and while to iterate lists and ranges",
      "Avoid infinite loops; know when to use break / continue",
      "Loop over rows of simple in-memory data (list of dicts) as prep for CSV/JSON",
    ],
    links: [{ label: "Python · for", href: "https://docs.python.org/3/tutorial/controlflow.html#for-statements" }],
  },
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Functions for reuse",
    focus: "Package steps you’ll reuse across tests (login helpers, parsers, wait helpers).",
    tasks: [
      "Define functions with parameters, return values, and default args",
      "Avoid hidden globals; pass data in and out explicitly",
      "Refactor duplicated script blocks into one function",
    ],
    links: [{ label: "Python · def", href: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" }],
  },
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Files & test data",
    focus: "Load inputs from disk — prerequisite for CSV/JSON-driven testing.",
    tasks: [
      "Read and write text files; understand encoding (UTF-8)",
      "Parse a small JSON file with json.load; read a CSV row with csv module",
      "Keep test data in a dedicated folder and use paths relative to the project",
    ],
    links: [
      { label: "Python · json", href: "https://docs.python.org/3/library/json.html" },
      { label: "Python · csv", href: "https://docs.python.org/3/library/csv.html" },
    ],
  },
  {
    phase: 1,
    phaseTitle: "Python Foundations for Automation",
    title: "Exceptions, modules & OOP intro",
    focus: "Fail clearly and structure code for larger automation projects.",
    tasks: [
      "Use try / except / finally; raise meaningful errors with context",
      "Split code across modules; import from your own packages",
      "Introduce a small class (e.g. config holder or page helper) — enough for later POM",
    ],
    links: [
      { label: "Python · errors", href: "https://docs.python.org/3/tutorial/errors.html" },
      { label: "Python · modules", href: "https://docs.python.org/3/tutorial/modules.html" },
    ],
  },

  {
    phase: 2,
    phaseTitle: "Playwright Core Concepts",
    title: "Architecture, setup & contexts",
    focus: "Know how Playwright runs browsers and why contexts isolate sessions.",
    tasks: [
      "Read Playwright overview: Chromium, Firefox, WebKit; one API across engines",
      "Install Playwright for Python and browser binaries (playwright install)",
      "Launch browser vs browser context vs page — when to create a new context",
    ],
    links: [
      { label: "Playwright Python · Intro", href: "https://playwright.dev/python/docs/intro" },
      { label: "Library (sync/async)", href: "https://playwright.dev/python/docs/library" },
    ],
  },
  {
    phase: 2,
    phaseTitle: "Playwright Core Concepts",
    title: "Web element interaction",
    focus: "Perform realistic user actions with Playwright’s actionability checks.",
    tasks: [
      "click, dblclick, fill, type, press, hover — prefer locators + auto-wait",
      "Keyboard modifiers and shortcuts where your app needs them",
      "Understand that actions retry until timeouts when using locators",
    ],
    links: [{ label: "Page · input", href: "https://playwright.dev/python/docs/input" }],
  },
  {
    phase: 2,
    phaseTitle: "Playwright Core Concepts",
    title: "Forms, controls & workflows",
    focus: "Automate end-to-end user journeys through forms and controls.",
    tasks: [
      "Select options, checkboxes, radios; file input (preview of uploads later)",
      "Chain steps into a workflow: navigate → fill → submit → assert next view",
      "Identify flaky patterns (fixed sleeps) and replace with assertions",
    ],
    links: [{ label: "Locators", href: "https://playwright.dev/python/docs/locators" }],
  },
  {
    phase: 2,
    phaseTitle: "Playwright Core Concepts",
    title: "Locator strategies",
    focus: "Prefer stable, role- and attribute-based locators; use CSS/XPath when needed.",
    tasks: [
      "Master get_by_role, get_by_text, get_by_label, get_by_test_id",
      "Use CSS and XPath for legacy or dynamic DOM corners — document why",
      "Avoid selectors tied only to style classes that change with redesigns",
    ],
    links: [{ label: "Best practices", href: "https://playwright.dev/python/docs/best-practices" }],
  },
  {
    phase: 2,
    phaseTitle: "Playwright Core Concepts",
    title: "Assertions, dialogs & pop-ups",
    focus: "Assert UI state and handle alerts, confirms, prompts safely.",
    tasks: [
      "Use expect() for page and locator assertions (visibility, text, value)",
      "Handle dialog events before the action that triggers them",
      "Practice file chooser / popup patterns from docs when your app uses them",
    ],
    links: [
      { label: "Assertions", href: "https://playwright.dev/python/docs/test-assertions" },
      { label: "Dialogs", href: "https://playwright.dev/python/docs/dialogs" },
    ],
  },
  {
    phase: 2,
    phaseTitle: "Playwright Core Concepts",
    title: "Synchronization, stability & diagnostics",
    focus: "Rely on auto-wait; tune timeouts; capture evidence on failure.",
    tasks: [
      "Explain Playwright auto-wait vs arbitrary sleep",
      "Set reasonable timeouts; use expect retries instead of long sleeps",
      "Capture screenshots and traces on failure; read a trace in Trace Viewer",
    ],
    links: [
      { label: "Timeouts", href: "https://playwright.dev/python/docs/test-timeouts" },
      { label: "Trace viewer", href: "https://playwright.dev/python/docs/trace-viewer-intro" },
    ],
  },

  {
    phase: 3,
    phaseTitle: "Framework Design & Reusability",
    title: "Page Object Model (POM)",
    focus: "Separate UI structure from test assertions for maintainability.",
    tasks: [
      "Define page classes with locators and action methods; tests call methods + assert",
      "Avoid assertions inside page objects if your team prefers tests-only assertions",
      "Refactor one messy test file into pages + thin tests",
    ],
    links: [{ label: "Playwright · best practices", href: "https://playwright.dev/python/docs/best-practices" }],
  },
  {
    phase: 3,
    phaseTitle: "Framework Design & Reusability",
    title: "Advanced UI: frames, windows, files",
    focus: "Automate complex surfaces beyond a single flat page.",
    tasks: [
      "Use frame_locator for iframes and nested frames",
      "Handle new tabs/windows with expect_popup / multiple Page objects",
      "Automate file download expectations and upload via set_input_files",
    ],
    links: [
      { label: "Frames", href: "https://playwright.dev/python/docs/api/class-framelocator" },
      { label: "Downloads", href: "https://playwright.dev/python/docs/downloads" },
    ],
  },
  {
    phase: 3,
    phaseTitle: "Framework Design & Reusability",
    title: "Session & configuration",
    focus: "Reuse auth state and externalize environment-specific settings.",
    tasks: [
      "Save and load storage_state to skip login in later tests",
      "Read URLs, timeouts, and credentials from JSON or YAML (never commit secrets)",
      "Document which config applies to local vs staging vs CI",
    ],
    links: [
      { label: "Authentication", href: "https://playwright.dev/python/docs/auth" },
      { label: "PyYAML (if using YAML)", href: "https://pypi.org/project/PyYAML/" },
    ],
  },
  {
    phase: 3,
    phaseTitle: "Framework Design & Reusability",
    title: "Debugging & tooling",
    focus: "Ship faster with Inspector, Trace Viewer, and Codegen — know limits.",
    tasks: [
      "Use PWDEBUG=1 / Playwright Inspector to step through a failure",
      "Record traces for CI failures; open trace.playwright.dev",
      "Generate starter code with Codegen, then replace with stable locators",
    ],
    links: [
      { label: "Codegen", href: "https://playwright.dev/python/docs/codegen" },
      { label: "Running tests", href: "https://playwright.dev/python/docs/running-tests" },
    ],
  },
  {
    phase: 3,
    phaseTitle: "Framework Design & Reusability",
    title: "Logging & reporting",
    focus: "Make failures diagnosable for the whole team.",
    tasks: [
      "Configure Python logging levels and structured messages in hooks/fixtures",
      "Attach screenshots and logs to HTML or Allure reports",
      "Define what appears in a “good” failure artifact for your CI",
    ],
    links: [
      { label: "Python · logging", href: "https://docs.python.org/3/library/logging.html" },
      { label: "Allure pytest", href: "https://docs.qameta.io/allure-report/frameworks/python/pytest/" },
    ],
  },

  {
    phase: 4,
    phaseTitle: "Test Execution & Data-Driven Automation",
    title: "Pytest integration",
    focus: "Structure suites with fixtures, setup/teardown, and selection.",
    tasks: [
      "Use pytest-playwright fixtures (page, context) and custom fixtures",
      "Organize tests in folders; name files for discovery",
      "Run subsets with -k, markers, or paths; share fixtures via conftest.py",
    ],
    links: [
      { label: "pytest-playwright", href: "https://playwright.dev/python/docs/test-runners" },
      { label: "pytest fixtures", href: "https://docs.pytest.org/en/stable/how-to/fixtures.html" },
    ],
  },
  {
    phase: 4,
    phaseTitle: "Test Execution & Data-Driven Automation",
    title: "Data-driven testing",
    focus: "Drive the same test logic with multiple rows of data.",
    tasks: [
      "Use @pytest.mark.parametrize for in-code data sets",
      "Load cases from CSV and JSON; keep data files versioned with tests",
      "Assert clear messages when a specific row fails",
    ],
    links: [{ label: "pytest parametrize", href: "https://docs.pytest.org/en/stable/how-to/parametrize.html" }],
  },
  {
    phase: 4,
    phaseTitle: "Test Execution & Data-Driven Automation",
    title: "Parallel & cross-browser",
    focus: "Shorten feedback time and increase coverage.",
    tasks: [
      "Run tests in parallel with pytest-xdist or Playwright’s parallel options",
      "Execute against Chromium, Firefox, WebKit from CLI or config",
      "Balance workers vs machine resources; watch for shared state bugs",
    ],
    links: [{ label: "Running tests · multi-browser", href: "https://playwright.dev/python/docs/running-tests" }],
  },

  {
    phase: 5,
    phaseTitle: "CI/CD & Automation Operations",
    title: "Git & repository structure",
    focus: "Collaborate cleanly on automation code.",
    tasks: [
      "Branch, commit, push, pull; open PRs for framework changes",
      "Lay out tests, config, fixtures, and data in a predictable repo tree",
      "Ignore secrets and local artifacts via .gitignore",
    ],
    links: [
      { label: "GitHub · Git guides", href: "https://github.com/git-guides" },
      { label: "Playwright · CI", href: "https://playwright.dev/python/docs/ci" },
    ],
  },
  {
    phase: 5,
    phaseTitle: "CI/CD & Automation Operations",
    title: "CI: GitHub Actions or Jenkins",
    focus: "Run the suite on every change with consistent dependencies.",
    tasks: [
      "Create a workflow/job: checkout, setup Python, install deps, playwright install --with-deps, pytest",
      "Publish traces/screenshots as CI artifacts on failure",
      "Define when tests run (PR, nightly, main branch)",
    ],
    links: [
      { label: "Playwright · GitHub Actions", href: "https://playwright.dev/python/docs/ci#github-actions" },
      { label: "GitHub Actions docs", href: "https://docs.github.com/en/actions" },
    ],
  },
  {
    phase: 5,
    phaseTitle: "CI/CD & Automation Operations",
    title: "Reporting & maintenance",
    focus: "Keep the suite trusted as the product evolves.",
    tasks: [
      "Tune flaky-test triage: quarantine, owner, deadline",
      "Version test data with application schema changes",
      "Schedule periodic review of selectors and deprecated API usage",
    ],
    links: [{ label: "Playwright · best practices", href: "https://playwright.dev/python/docs/best-practices" }],
  },

  {
    phase: 6,
    phaseTitle: "Advanced Automation (UI + API + Database)",
    title: "Hybrid UI & API testing",
    focus: "Use requests to set up or verify backend state alongside UI.",
    tasks: [
      "Call REST endpoints with requests or Playwright’s APIRequestContext",
      "Create data via API, assert via UI — or reverse",
      "Share auth tokens between API and browser context where safe",
    ],
    links: [
      { label: "requests", href: "https://requests.readthedocs.io/en/latest/" },
      { label: "API testing", href: "https://playwright.dev/python/docs/api-testing" },
    ],
  },
  {
    phase: 6,
    phaseTitle: "Advanced Automation (UI + API + Database)",
    title: "Advanced API validation",
    focus: "Assert contracts, not just status 200.",
    tasks: [
      "Check status, headers, JSON body with schema or key paths",
      "Model negative cases (4xx/5xx) and error payloads",
      "Chain API setup steps before launching expensive UI flows",
    ],
    links: [{ label: "APIRequestContext", href: "https://playwright.dev/python/docs/api/class-apirequestcontext" }],
  },
  {
    phase: 6,
    phaseTitle: "Advanced Automation (UI + API + Database)",
    title: "Database testing concepts",
    focus: "Validate persistence and consistency — vendor-agnostic ideas.",
    tasks: [
      "Explain when UI-only tests miss DB regressions",
      "With a sandbox DB, connect via Python driver (e.g. psycopg2, mysql-connector, or SQLAlchemy core)",
      "Run SELECTs to assert post-condition; clean up test rows in teardown",
      "Compare a UI-visible value to a queried row (end-to-end consistency)",
    ],
    links: [
      { label: "Python DB API (PEP 249)", href: "https://peps.python.org/pep-0249/" },
      { label: "SQLAlchemy", href: "https://www.sqlalchemy.org/" },
    ],
  },

  {
    phase: 7,
    phaseTitle: "Modern Playwright Capabilities",
    title: "Mobile & responsive testing",
    focus: "Emulate devices and validate layout at key breakpoints.",
    tasks: [
      "Use device presets or custom viewport sizes",
      "Test touch-friendly targets and overflow issues at small widths",
      "Combine viewport changes with screenshot comparison (lead-in to visual testing)",
    ],
    links: [{ label: "Emulation", href: "https://playwright.dev/python/docs/emulation" }],
  },
  {
    phase: 7,
    phaseTitle: "Modern Playwright Capabilities",
    title: "Network & environment simulation",
    focus: "Reproduce real-world conditions beyond happy-path Wi‑Fi.",
    tasks: [
      "Mock geolocation and permissions when your app uses maps or locale",
      "Simulate offline or slow networks with routing or browser context options",
      "Intercept and modify requests/responses for fault injection",
    ],
    links: [
      { label: "Network", href: "https://playwright.dev/python/docs/network" },
      { label: "Emulation · geolocation", href: "https://playwright.dev/python/docs/emulation#geolocation" },
    ],
  },
  {
    phase: 7,
    phaseTitle: "Modern Playwright Capabilities",
    title: "Cloud execution",
    focus: "Scale browsers without maintaining every local matrix.",
    tasks: [
      "Compare hosted grid offerings (vendor docs) vs self-hosted agents",
      "Run the same suite against cloud browsers with secrets in CI",
      "Track cost vs parallelization and flake rate",
    ],
    links: [{ label: "Playwright · CI", href: "https://playwright.dev/python/docs/ci" }],
  },
  {
    phase: 7,
    phaseTitle: "Modern Playwright Capabilities",
    title: "Visual regression testing",
    focus: "Catch unintended UI changes with screenshots.",
    tasks: [
      "Take baseline screenshots in a controlled environment",
      "Use Playwright screenshot assertions or integrate a visual tool",
      "Manage flakiness from animations (disable or wait for stable state)",
    ],
    links: [{ label: "Screenshots", href: "https://playwright.dev/python/docs/screenshots" }],
  },

  {
    phase: 8,
    phaseTitle: "End-to-End Framework Project",
    title: "Capstone: enterprise-style framework",
    focus: "Combine UI, API, DB checks, CI, and reporting in one coherent project.",
    tasks: [
      "Design folder layout: pages, tests, api clients, db helpers, config, data",
      "Implement one critical user journey with API seeding and DB assertion",
      "Wire CI with artifacts; document how new contributors run and extend tests",
      "Write a short ADR or README section on conventions (locators, data, secrets)",
    ],
    links: [
      { label: "Playwright Python", href: "https://playwright.dev/python/docs/intro" },
      { label: "pytest", href: "https://docs.pytest.org/" },
    ],
  },
];
