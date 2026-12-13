import type { Profile } from './types';

// The career profile: the one source for /profile/, /profile.json, /profile.md and /llms.txt.
// Rules: employers and public products only (no internal tools, teams or colleagues); never a phone number or email.
export const profile: Profile = {
  basics: {
    name: 'Canhua Li',
    label: 'Senior Software Engineer · AI Agents & Evaluation',
    summary:
      "Senior engineer who builds enterprise AI agents and proves they work. I've shipped Microsoft 365 Copilot agents end to end and built the evaluation, telemetry, and AI-assisted analysis tooling that shows where agent quality actually breaks. That quality focus comes from 10 years as a senior developer at Microsoft, shipping Windows, WSL, WinUI, React Native for Windows, and Viva Goals.",
    location: { city: 'Seattle', region: 'WA', countryCode: 'US' },
    profiles: [
      { network: 'LinkedIn', username: 'licanhua', url: 'https://www.linkedin.com/in/licanhua' },
      { network: 'GitHub', username: 'licanhua', url: 'https://github.com/licanhua' },
      { network: 'GitHub', username: 'licanhuadev', url: 'https://github.com/licanhuadev' },
      { network: 'GitHub', username: 'MyNewWish', url: 'https://github.com/MyNewWish' },
      { network: 'Website', username: 'mynewwish.com', url: 'https://mynewwish.com' },
    ],
  },
  work: [
    {
      name: 'MyNewWish LLC',
      position: 'Founder',
      url: 'https://mynewwish.com',
      startDate: '2026-11',
      summary: 'Self-employed. Prototyping and shipping products built with AI coding agents, in public.',
      highlights: [
        'Built comfy-gateway (Python, open source), which exposes local ComfyUI workflows as an OpenAI-compatible API and MCP server for image, video, and audio generation.',
        'Shipped ad-free browser games (TypeScript) and a HackerRank-style Python practice tool.',
        "Run YouTube channels, including Kids' Bedtime Picture Book Stories and The AI Engineer Interview.",
      ],
    },
    {
      name: 'Microsoft',
      position: 'Senior Software Engineer, Copilot, Agents & Platform',
      location: 'Redmond, WA',
      startDate: '2024-09',
      endDate: '2026-10',
      highlights: [
        'Raised Workforce Insights agent accuracy and eval pass rate from 80% to 95% through backend and AI orchestration work (agent logic, API integrations, prompt tuning, hallucination mitigation) on an 8-engineer team. The agent serves all Microsoft enterprise customers at tens of thousands of requests per day.',
        'Expanded from packaging owner to drive quality and integration across 5 teams for the Employee Self-Service Agent. Built its test infrastructure with LLM-as-judge evaluation and golden queries, and served as dev contact for its first customer. The private preview shipped on schedule in early 2025; the agent opened to all Microsoft employees in 2025 and is now available to all customers.',
        'Overturned the root-cause assumption by analyzing a 200-query eval suite that runs twice daily (about 70 GB of logs a week). Only 10% of failures came from the suspected cause; the real problem was the agent adding constraints users never asked for. The analysis stopped the shipment of a fix that would only have added complexity.',
        'Built an AI quality dashboard that joins production telemetry with eval results. It became the primary tool for monitoring AI quality and release health, used by leadership and 10+ people daily, and catches upstream regressions more than once a week.',
        'Built Claude Code and Copilot skills that analyze hundreds of GB of eval logs, cutting each investigation from 1–2 days to about 1 hour and surfacing every failure instead of a sample. 3 data scientists and 5 developers use them before shipping models, prompts, and major changes.',
      ],
    },
    {
      name: 'Microsoft',
      position: 'Senior Software Engineer (Full Stack), Viva Goals',
      location: 'Redmond, WA',
      startDate: '2022-09',
      endDate: '2024-09',
      highlights: [
        'Led design, full-stack delivery, and public release of the Viva Goals Azure DevOps extension (Visual Studio Marketplace), which brings OKR alignment and check-ins into Azure DevOps work items.',
        'Led, designed, and built a shared platform for in-product experiences, email, and Teams notifications.',
      ],
    },
    {
      name: 'Microsoft',
      position: 'Senior Software Engineer, Windows, WSL & Developer Platform',
      location: 'Redmond, WA',
      startDate: '2017-03',
      endDate: '2022',
      highlights: [
        'WSL (2020): shipped WSL and File Explorer integration, a feature requested for a year but never scheduled. Drove it across the Shell and Kernel teams and used kernel debugging to fix eager distro launches.',
        'React Native for Windows (2019–2020): built the first JavaScript E2E test framework and added W3C support to WinAppDriver, which unblocked modern WebDriver clients.',
        'WinUI (2017–2022): shipped Windows 10 and 11 UI features: NavigationView (hierarchical and Top), Acrylic (including the Win32 taskbar), Reveal, the Japanese-era CalendarView, and conditional XAML.',
        'Key contributor to Windows reverse integration, working with 50+ engineers across 5 teams. Contributed to early Adaptive Cards development (2021–2022).',
      ],
    },
    {
      name: 'Egencia (an Expedia company)',
      position: 'Software Engineer in Test',
      startDate: '2015-08',
      endDate: '2017-03',
      highlights: [
        'Built the expense service (backend). Defined the test automation strategy for car, flight, and hotel booking and checkout, and built an open-sourced Java Selenium page-object framework.',
      ],
    },
    { name: 'Yahoo', position: 'Software Quality Engineer, Personalization Platform', location: 'Beijing', startDate: '2014', endDate: '2014', highlights: [] },
    { name: 'Alcatel-Lucent', position: 'Senior Software Engineer in Test, then System Engineer', location: 'Beijing', startDate: '2008', endDate: '2014', highlights: [] },
    { name: 'CIeNet (Motorola contractor)', position: 'Senior Software Engineer', location: 'Beijing', startDate: '2004-08', endDate: '2007-12', highlights: [] },
    { name: 'Datang Mobile', position: 'Software Engineer', location: 'Beijing', startDate: '2003', endDate: '2004', highlights: [] },
  ],
  // Selected work before the layoff. Demos since Day 0 are added automatically.
  projects: [
    { name: 'Workforce Insights agent', description: 'A Microsoft 365 Copilot agent that answers questions about an organization. Accuracy went from 80% to 95%.', url: 'https://learn.microsoft.com/en-us/copilot/manage/workforce-insights-agent', startDate: '2025', endDate: '2026', keywords: ['AI agent', 'Python', 'C#'] },
    { name: 'Employee Self-Service Agent', description: 'A Microsoft 365 Copilot agent for HR and IT help. Built its LLM-as-judge test infrastructure and drove quality across 5 teams.', url: 'https://learn.microsoft.com/en-us/copilot/employee-self-service/declarative-agent-overview', startDate: '2024', endDate: '2025', keywords: ['AI agent', 'LLM evaluation'] },
    { name: 'Viva Goals Azure DevOps extension', description: 'Led it from design to public release on the Visual Studio Marketplace.', url: 'https://learn.microsoft.com/en-us/viva/goals/azure-devops-extension', startDate: '2022', endDate: '2024', keywords: ['Full stack', 'Ruby'] },
    { name: 'Adaptive Cards', description: 'An open card format for UI in Teams, Outlook, and Windows. Worked on its early development.', url: 'https://github.com/microsoft/AdaptiveCards', startDate: '2021', endDate: '2022', keywords: ['TypeScript', 'C#'] },
    { name: 'WSL and File Explorer', description: 'Linux files in File Explorer, driven across the Shell and Kernel teams.', url: 'https://learn.microsoft.com/en-us/windows/wsl/filesystems', startDate: '2020', keywords: ['C++', 'Kernel / OS'] },
    { name: 'React Native for Windows', description: 'Its first JavaScript E2E test framework, and W3C support in WinAppDriver.', url: 'https://github.com/microsoft/react-native-windows', startDate: '2019', endDate: '2020', keywords: ['C++', 'TypeScript'] },
    { name: 'WinUI', description: 'The native UI framework for Windows: NavigationView, Acrylic, Reveal and the Japanese-era CalendarView.', url: 'https://github.com/microsoft/microsoft-ui-xaml', startDate: '2017', endDate: '2022', keywords: ['C++', 'C#'] },
  ],
  skills: [
    { name: 'AI & Agents', keywords: ['Agent orchestration', 'MCP servers', 'OpenAI-compatible APIs', 'Prompt engineering', 'LLM evaluation (LLM-as-judge, golden queries)', 'Hallucination mitigation', 'Text-to-SQL', 'Claude Code and GitHub Copilot (skills, subagents)'] },
    { name: 'Engineering', keywords: ['Backend', 'Frontend', 'Kernel / OS (WSL, Windows)', 'C#', 'Python', 'C++', 'TypeScript', 'JavaScript', 'Ruby', 'Java', 'React', 'Node.js', 'Azure', 'Docker', 'Kubernetes', 'Linux', 'CI/CD'] },
    { name: 'Quality', keywords: ['Telemetry and quality dashboards', 'E2E automation (Selenium, WebdriverIO, Appium, WinAppDriver)', 'Performance engineering'] },
  ],
  education: [
    { institution: 'University of Science and Technology Beijing', studyType: 'M.S.', area: 'Computer Science & Application' },
    { institution: 'University of Science and Technology Beijing', studyType: 'B.S.', area: 'Computer Science & Technology' },
  ],
  awards: [{ title: 'US patent application: context-aware search autocomplete', awarder: 'Yahoo' }],
};
