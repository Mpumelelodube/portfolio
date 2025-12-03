export const projects = [
  {
    name: 'Multibid',
    description:
      'An online auction platform where users can browse lots, place bids, and track outcomes, with near real‑time bid updates powered by webhooks.',
    tech: ['PHP', 'Laravel', 'Blade', 'Inertia.js', 'MySQL'],
    liveUrl: 'https://multibid.co.za/',
    highlight:
      'Implemented the bidding and webhook flow so that new bids and outbid states stay in sync without users refreshing the page.',
  },
  // Removed placeholder portfolio projects to keep this list focused on real work.
  {
    name: 'TSCZ Automation',
    description:
      'Internal business process automation platform for the Traffic Safety Council of Zimbabwe, streamlining licensing, approvals, and compliance workflows.',
    tech: ['Angular', 'TypeScript', 'REST APIs'],
    liveUrl: 'https://manera.trafficsafety.co.zw/',
    highlight:
      'Led the Angular frontend implementation, building dashboards and form flows that helped reduce manual processing time for internal teams.',
  },
  {
    name: 'Aximos Van Sales',
    description:
      'End-to-end van sales solution where field agents capture orders, invoices, and stock movements on a mobile app, synced to a central back office.',
    tech: ['Angular', 'PHP', 'Laravel', 'REST APIs', 'Mobile app'],
    highlight:
      'Worked across both the Angular frontend and Laravel backend, implementing core sales journeys and the APIs used by the mobile app for agents in the field.',
  },
  {
    name: 'Trucheck',
    description:
      'Inspection and verification platform with a Laravel + React/Inertia web console and a React Native/Expo mobile app for capturing live, geo-tagged reports.',
    tech: [
      'React',
      'React Native',
      'Expo',
      'Laravel',
      'Inertia.js',
      'MySQL',
      'GCP',
      'Firebase',
    ],
    webUrl: 'https://console.trucheck.online/',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.elulaonline.trucheck&hl=en',
    highlight:
      'Built core flows across the Laravel web portal and Expo mobile app so teams can create timestamped, GPS-accurate reports from the field 24/7.',
  },
  {
    name: 'Zim Cricket Ticketing',
    description:
      'Ticketing platform for Zimbabwe Cricket with an Angular web portal for sales and reporting, plus a marshal-facing mobile app used on scanner devices at venue gates.',
    tech: ['Angular', 'PHP', 'Laravel', 'REST APIs', 'Java (Android)'],
    highlight:
      'Built the Angular portal and the Java-based scanning app that validates tickets on device and syncs scans back to the Laravel backend in real time.',
  },
  {
    name: 'Zim Cricket Online Payments',
    description:
      'Online payments platform for Zimbabwe Cricket, where fans can purchase tickets and services through a secure Angular frontend backed by a Laravel API.',
    tech: ['Angular', 'PHP', 'Laravel', 'Payment gateways', 'REST APIs'],
    liveUrl: 'https://test.axistickets.co.zw/home/index',
    highlight:
      'Implemented the Angular front end and Laravel backend integrations with multiple payment gateways to handle ticket purchases and transaction callbacks reliably.',
  },
  {
    name: 'Fiscal Cloud',
    description:
      'Fiscal device management platform that onboards clients, manages licences, and syncs invoices with ZIMRA FDMs, giving finance teams a single place to track compliance.',
    tech: ['Angular', 'PHP', 'Laravel', 'REST APIs'],
    liveUrl: 'https://fiscalcloud.co.zw/',
    highlight:
      'Delivered both the Angular frontend and Laravel backend, including fiscal device lifecycle flows, client management, and integrations with the ZIMRA FDMs system.',
  },
  {
    name: 'Prodairy Automation',
    description:
      'Business process automation system for Prodairy that replaced spreadsheet and paper-based workflows with a centralized Angular web application.',
    tech: ['Angular', 'TypeScript', 'REST APIs'],
    highlight:
      'Led the Angular frontend, building dashboards and guided flows that digitised key internal processes and reduced manual work for operations teams.',
  },
  {
    name: 'ClicknHire',
    description:
      'Recruitment and background check platform with candidate onboarding, document collection, and verification workflows powered by Angular and Firebase.',
    tech: ['Angular', 'Firebase', 'GCP Cloud Functions'],
    highlight:
      'Built core Angular flows and serverless Firebase/GCP Cloud Functions to handle candidate data, checks, and status updates without managing traditional servers.',
  },
]


