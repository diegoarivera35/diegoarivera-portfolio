export type Language = 'en' | 'es';

export interface SplunkDetectionTab {
  id: 'kerberoasting' | 'smb-spray' | 'encoded-ps';
  label: string;
  mitreId: string;
  technique: string;
  tactic: string;
  eventCode: string;
  targetHost: string;
  dataSource: string;
  summary: string;
  spl: string;
  alertSeverity: string;
  alertTitle: string;
  outputColumns: string[];
  outputRows: string[][];
}

export interface GalleryItem {
  id: string;
  step: string;
  filename: string;
  url: string;
  phase: string;
  title: string;
  caption: string;
}

export interface SecondaryProject {
  id: string;
  title: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ArchiveProject {
  id: string;
  title: string;
  description: string;
  stack: string;
  source: string;
  url: string;
  linkLabel: string;
}

export interface TechStackColumn {
  id: 'siem' | 'lab' | 'cloud' | 'fullstack';
  title: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  code: string;
  status: string;
  detail: string;
  variant: 'verified' | 'progress';
  verifyUrl?: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  kind: string;
  description: string;
}

export interface TranslationContent {
  meta: {
    pageTitle: string;
    skipToContent: string;
  };
  nav: {
    about: string;
    detectionLab: string;
    projects: string;
    techStack: string;
    credentials: string;
    contact: string;
    githubAria: string;
    languageAria: string;
    menuOpenAria: string;
    menuCloseAria: string;
  };
  hero: {
    badge: string;
    locationBadge: string;
    locationAvailability: string;
    name: string;
    subtitle: string;
    primaryCta: string;
    resumeLabel: string;
    resumeEn: string;
    resumeEs: string;
    resumeEnAria: string;
    resumeEsAria: string;
    portraitAlt: string;
  };
  about: {
    heading: string;
    factsAria: string;
    paragraphs: string[];
    facts: {
      label: string;
      value: string;
    }[];
  };
  console: {
    windowTitle: string;
    searchScope: string;
    tablistAria: string;
    tableCaption: string;
    copySpl: string;
    copied: string;
    copiedAnnouncement: string;
    tacticLabel: string;
    dataSourceLabel: string;
    hostLabel: string;
    eventIdLabel: string;
    alertOutputLabel: string;
    tabs: SplunkDetectionTab[];
  };
  lab: {
    heading: string;
    subtitle: string;
    repoCta: string;
    architectureTitle: string;
    nodes: {
      kali: { name: string; role: string; meta: string };
      dc01: { name: string; role: string; meta: string };
      wkstn01: { name: string; role: string; meta: string };
      splunk: { name: string; role: string; meta: string };
    };
    flowAttackLabel: string;
    flowTelemetryLabel: string;
    highlights: {
      metric: string;
      title: string;
      description: string;
    }[];
    galleryHeading: string;
    gallerySubtext: string;
    openLightboxLabel: string;
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
    lightboxOpenRaw: string;
    lightboxImageFallback: string;
    screenshots: GalleryItem[];
  };
  projects: {
    heading: string;
    subtitle: string;
    items: SecondaryProject[];
    archive: {
      heading: string;
      subtitle: string;
      toggleExpand: string;
      toggleCollapse: string;
      countLabel: string;
      items: ArchiveProject[];
    };
  };
  stack: {
    heading: string;
    subtitle: string;
    columns: TechStackColumn[];
  };
  credentials: {
    heading: string;
    subtitle: string;
    certificationsHeading: string;
    verifyCredential: string;
    inProgressNote: string;
    timelineHeading: string;
    certifications: CertificationItem[];
    timeline: TimelineItem[];
  };
  contact: {
    heading: string;
    subtitle: string;
    locationLabel: string;
    locationValue: string;
    locationNote: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    copiedEmailAnnouncement: string;
    whatsappLabel: string;
    whatsappBadge: string;
    whatsappCta: string;
    whatsappUrl: string;
    githubLabel: string;
    resumeHeading: string;
    resumeEnBtn: string;
    resumeEsBtn: string;
    footerCopyright: string;
  };
}

const SCREENSHOT_BASE =
  'https://raw.githubusercontent.com/diegoarivera35/ad-splunk-detection-lab/main/screenshots';

const KERBEROASTING_SPL = `index=main sourcetype="WinEventLog:Security" EventCode=4769
| search Ticket_Encryption_Type="0x17" Service_Name="svc_sql"
| eval host_target="DC01", mitre_id="T1558.003"
| stats count earliest(_time) as first_seen latest(_time) as last_seen
    values(Client_Address) as src_ip by Account_Name Service_Name Ticket_Encryption_Type host_target
| where count >= 1`;

const SMB_SPRAY_SPL = `index=main sourcetype="WinEventLog:Security" EventCode=4625 Logon_Type=3
| bin _time span=5m
| stats dc(Account_Name) as unique_accounts count as failed_attempts
    values(Account_Name) as targeted_users by _time Source_Network_Address host
| where unique_accounts >= 3
| sort - unique_accounts`;

const ENCODED_PS_SPL = `index=main sourcetype="WinEventLog:Microsoft-Windows-PowerShell/Operational" EventCode=4104
| search host="WKSTN01" ("-enc" OR "-EncodedCommand" OR "FromBase64String")
| rex field=ScriptBlockText "(?i)(?:-enc(?:odedcommand)?\\s+)(?<b64_payload>[A-Za-z0-9+/=]{16,})"
| table _time host UserID EventCode b64_payload ScriptBlockText
| sort - _time`;

export const translations: Record<Language, TranslationContent> = {
  en: {
    meta: {
      pageTitle: 'Diego Alexander Rivera Acosta | SOC Analyst & Detection Engineering',
      skipToContent: 'Skip to main content',
    },
    nav: {
      about: 'About',
      detectionLab: 'Detection Lab',
      projects: 'Projects',
      techStack: 'Tech Stack',
      credentials: 'Credentials',
      contact: 'Contact',
      githubAria: 'GitHub profile',
      languageAria: 'Switch language',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
    },
    hero: {
      badge: 'SOC Analyst • Detection Engineering • AWS Cloud Security',
      locationBadge: 'Toronto, Canada • Bogotá, Colombia',
      locationAvailability: 'Open to roles in Canada & Colombia',
      name: 'Diego Alexander Rivera Acosta',
      subtitle:
        'From Industrial Design and 8+ years of Full-Stack Web Engineering into Cybersecurity Operations, Splunk SIEM Detection Engineering, and AWS Cloud Security.',
      primaryCta: 'Explore Detection Lab',
      resumeLabel: 'Download Resume',
      resumeEn: 'EN',
      resumeEs: 'ES',
      resumeEnAria: 'Download Resume in English (PDF)',
      resumeEsAria: 'Download Resume in Spanish (PDF)',
      portraitAlt: 'Diego Alexander Rivera Acosta',
    },
// ENGLISH (en)
about: {
  heading: 'About Me',
  factsAria: 'Profile summary',
  paragraphs: [
    'I earned my degree in Industrial Design at Universidad de los Andes in Bogotá, which shaped how I think about users and systems, though my career quickly became focused on software. For over eight years, I built and maintained high-traffic websites, e-commerce platforms, and Smart TV applications for major Colombian media and entertainment companies like Cine Colombia and RCN TV.',
    'After moving to Toronto and completing postgraduate programs in Web Development (Humber College) and Cyber Security Operations (York University), I shifted my development background toward defensive and application security—building Splunk SIEM detections, hardening Active Directory environments, securing HL7 FHIR healthcare APIs, and studying AWS Cloud Security.',
    'Having spent years building production applications from the ground up, I understand how code breaks and how attackers exploit misconfigurations. Today, I focus on Application Security, Cloud Security, and Cybersecurity Analysis—roles where my development background adds immediate value across teams in Canada and Colombia.',
  ],
  facts: [
    {
      label: 'Base & Availability',
      value: 'Toronto, Canada • Bogotá, Colombia (Hybrid / Remote)',
    },
    {
      label: 'Target Roles',
      value: 'Application Security, Cloud Security, Cybersecurity Analyst, Secure Full-Stack Dev',
    },
    {
      label: 'Background',
      value: '8+ years web & app development + Industrial Design degree',
    },
    {
      label: 'Languages',
      value: 'English (Fluent) • Spanish (Native)',
    },
  ],
},
    console: {
      windowTitle: 'Splunk Enterprise • Search & Reporting',
      searchScope: 'index=main • DC01 / WKSTN01',
      tablistAria: 'Splunk SPL detection rules',
      tableCaption: 'Simulated Splunk alert results for the selected detection rule',
      copySpl: 'Copy SPL',
      copied: 'Copied SPL',
      copiedAnnouncement: 'SPL query copied to clipboard',
      tacticLabel: 'MITRE Tactic',
      dataSourceLabel: 'Data Source',
      hostLabel: 'Target Host',
      eventIdLabel: 'Event ID',
      alertOutputLabel: 'Simulated Alert Output',
      tabs: [
        {
          id: 'kerberoasting',
          label: 'T1558.003 • Kerberoasting',
          mitreId: 'T1558.003',
          technique: 'Kerberoasting (RC4-HMAC Downgrade)',
          tactic: 'Credential Access',
          eventCode: 'EventCode=4769',
          targetHost: 'DC01 (Windows Server 2022)',
          dataSource: 'WinEventLog:Security',
          summary:
            'Detects Kerberos TGS ticket requests encrypted with RC4-HMAC (0x17) targeting service account svc_sql on DC01.',
          spl: KERBEROASTING_SPL,
          alertSeverity: 'HIGH',
          alertTitle: 'RC4-HMAC TGS Service Ticket Request Detected',
          outputColumns: ['host', 'Service_Name', 'Encryption', 'src_ip', 'count'],
          outputRows: [['DC01', 'svc_sql', '0x17 (RC4-HMAC)', '192.168.1.30', '3']],
        },
        {
          id: 'smb-spray',
          label: 'T1110.003 • SMB Spray',
          mitreId: 'T1110.003',
          technique: 'Password Spraying over SMB',
          tactic: 'Credential Access',
          eventCode: 'EventCode=4625',
          targetHost: 'DC01 (auditpol Enabled)',
          dataSource: 'WinEventLog:Security (Logon_Type=3)',
          summary:
            'Correlates network logon failures in 5-minute buckets to surface horizontal password sprays hitting 3 or more distinct accounts.',
          spl: SMB_SPRAY_SPL,
          alertSeverity: 'HIGH',
          alertTitle: 'Horizontal SMB Password Spray Threshold Exceeded',
          outputColumns: ['_time (5m)', 'Source_IP', 'unique_accounts', 'failed_attempts', 'host'],
          outputRows: [['14:20:00', '192.168.1.30', '6', '18', 'DC01']],
        },
        {
          id: 'encoded-ps',
          label: 'T1059.001 • Encoded PS',
          mitreId: 'T1059.001',
          technique: 'Encoded PowerShell Script Block',
          tactic: 'Execution',
          eventCode: 'EventCode=4104',
          targetHost: 'WKSTN01 (Windows 11)',
          dataSource: 'PowerShell/Operational',
          summary:
            'Captures obfuscated Base64 PowerShell payloads via Script Block Logging on WKSTN01 and extracts payload strings for rapid analyst deobfuscation.',
          spl: ENCODED_PS_SPL,
          alertSeverity: 'MEDIUM',
          alertTitle: 'Obfuscated PowerShell Script Block Extracted',
          outputColumns: ['host', 'EventCode', 'Indicator', 'Decoded Action'],
          outputRows: [
            ['WKSTN01', '4104', '-EncodedCommand', 'IEX / Recon Payload Deobfuscated'],
          ],
        },
      ],
    },
    lab: {
      heading: 'Active Directory & Splunk SIEM Detection Engineering Lab',
      subtitle:
        'End-to-end adversary simulation and telemetry engineering lab running on an isolated Active Directory domain, validated with live Kali Linux attack chains and MITRE ATT&CK mapped SPL reports.',
      repoCta: 'View Repository on GitHub',
      architectureTitle: 'Lab Telemetry Architecture',
      nodes: {
        kali: {
          name: 'Kali Linux',
          role: 'Adversary Host',
          meta: '192.168.1.30 • Impacket / NetExec',
        },
        dc01: {
          name: 'DC01',
          role: 'Domain Controller',
          meta: 'Windows Server 2022 • auditpol + UF',
        },
        wkstn01: {
          name: 'WKSTN01',
          role: 'Domain Workstation',
          meta: 'Windows 11 • Sysmon XML + PS 4104',
        },
        splunk: {
          name: 'Splunk Enterprise',
          role: 'SIEM Indexer & Search Head',
          meta: 'index=main • 20,000+ Events',
        },
      },
      flowAttackLabel: 'Kerberoasting, SMB Spray & Encoded PS',
      flowTelemetryLabel: 'Universal Forwarders (9997/TCP)',
      highlights: [
        {
          metric: '20,000+ events',
          title: 'Full Endpoint & DC Telemetry Pipeline',
          description:
            'Deployed Splunk Universal Forwarders with custom inputs.conf, Sysmon XML instrumentation, and PowerShell Script Block Logging across DC01 and WKSTN01.',
        },
        {
          metric: 'EventCode 4625 fix',
          title: 'Resolved Windows Server 2022 Audit Blind Spot',
          description:
            'Diagnosed missing SMB logon failure telemetry on DC01 and enforced Advanced Audit Policy logging via auditpol to restore high-fidelity Logon_Type=3 visibility.',
        },
        {
          metric: '3 MITRE detections',
          title: 'Validated SPL Reports Against Live Attacks',
          description:
            'Authored repeatable SPL detection rules mapped to T1558.003, T1110.003, and T1059.001, verified directly against Impacket, NetExec, and Base64 PowerShell executions.',
        },
      ],
      galleryHeading: 'Lab Evidence & Detection Reports',
      gallerySubtext: 'Select any capture to inspect full resolution in the lightbox viewer.',
      openLightboxLabel: 'Inspect screenshot',
      lightboxClose: 'Close',
      lightboxPrev: 'Previous image',
      lightboxNext: 'Next image',
      lightboxOpenRaw: 'Open full image',
      lightboxImageFallback: 'Preview unavailable offline. Open the raw capture on GitHub.',
      screenshots: [
        {
          id: '01',
          step: '01',
          filename: '01-wkstn01-health.jpg',
          url: `${SCREENSHOT_BASE}/01-wkstn01-health.jpg`,
          phase: 'Telemetry Setup',
          title: 'WKSTN01 Domain & Forwarder Health',
          caption:
            'Baseline verification of domain membership, Sysmon service state, and Universal Forwarder connectivity on WKSTN01.',
        },
        {
          id: '02',
          step: '02',
          filename: '02-splunk-ingestion.png',
          url: `${SCREENSHOT_BASE}/02-splunk-ingestion.png`,
          phase: 'SIEM Ingestion',
          title: 'Splunk Enterprise Event Ingestion',
          caption:
            'Over 20,000 Windows Security, Sysmon, and PowerShell operational events indexed cleanly inside index=main.',
        },
        {
          id: '03',
          step: '03',
          filename: '03-inputs-conf.png',
          url: `${SCREENSHOT_BASE}/03-inputs-conf.png`,
          phase: 'Configuration',
          title: 'Universal Forwarder inputs.conf',
          caption:
            'Targeted log collection stanzas capturing Security, Sysmon Operational, and PowerShell Script Block logs with low noise.',
        },
        {
          id: '04',
          step: '04',
          filename: '04-kerberoasting-kali.jpg',
          url: `${SCREENSHOT_BASE}/04-kerberoasting-kali.jpg`,
          phase: 'T1558.003 Attack',
          title: 'Kerberoasting Execution from Kali',
          caption:
            'Impacket GetUserSPNs.py executed from 192.168.1.30 requesting an RC4-HMAC TGS ticket for service account svc_sql on DC01.',
        },
        {
          id: '05',
          step: '05',
          filename: '05-splunk-kerberoasting-report.png',
          url: `${SCREENSHOT_BASE}/05-splunk-kerberoasting-report.png`,
          phase: 'T1558.003 Detection',
          title: 'Splunk Kerberoasting SPL Report',
          caption:
            'EventCode=4769 detection surfacing 0x17 RC4-HMAC encryption downgrade targeting svc_sql on DC01.',
        },
        {
          id: '06',
          step: '06',
          filename: '06-password-spray-kali.png',
          url: `${SCREENSHOT_BASE}/06-password-spray-kali.png`,
          phase: 'T1110.003 Attack',
          title: 'SMB Password Spray from Kali',
          caption:
            'NetExec horizontal SMB credential spraying against domain accounts from 192.168.1.30.',
        },
        {
          id: '07',
          step: '07',
          filename: '07-splunk-password-spray-report.png',
          url: `${SCREENSHOT_BASE}/07-splunk-password-spray-report.png`,
          phase: 'T1110.003 Detection',
          title: 'Splunk SMB Spray SPL Report',
          caption:
            'Post-auditpol EventCode=4625 (Logon_Type=3) correlation flagging unique_accounts >= 3 within 5-minute windows.',
        },
        {
          id: '08',
          step: '08',
          filename: '08-encoded-powershell-wkstn01.png',
          url: `${SCREENSHOT_BASE}/08-encoded-powershell-wkstn01.png`,
          phase: 'T1059.001 Attack',
          title: 'Encoded PowerShell on WKSTN01',
          caption:
            'Simulated execution of Base64-encoded PowerShell payload on Windows 11 workstation WKSTN01.',
        },
        {
          id: '09',
          step: '09',
          filename: '09-splunk-encoded-powershell-report.png',
          url: `${SCREENSHOT_BASE}/09-splunk-encoded-powershell-report.png`,
          phase: 'T1059.001 Detection',
          title: 'Splunk Encoded PowerShell Report',
          caption:
            'EventCode=4104 Script Block Logging alert isolating and deobfuscating encoded PowerShell execution telemetry.',
        },
      ],
    },
    projects: {
      heading: 'Full-Stack & Healthcare Security Builds',
      subtitle:
        'Production-minded clinical and healthcare web applications combining clean interface architecture with security-first API engineering.',
      items: [
        {
          id: 'roma-v',
          title: 'Roma V GastroPed',
          role: 'Bilingual Clinical Pediatric Gastroenterology PWA',
          summary:
            'Mobile-first Progressive Web App supporting pediatric gastroenterology workflows with structured Rome V diagnostic criteria, an instant ES/EN bilingual interface, a clinical vs. research mode toggle, and a demo PIN access gate.',
          highlights: [
            'Interactive Rome V diagnostic criteria structured for rapid bedside reference',
            'Clinical vs. research mode toggle with tailored data views and validation flow',
            'Demo PIN access gate protecting staging clinical scenarios on Vercel',
          ],
          stack: ['React', 'Vite', 'Tailwind CSS', 'PWA', 'Bilingual ES/EN', 'Vercel'],
        },
        {
          id: 'mana-poct',
          title: 'MANA POCT Healthcare Platform',
          role: 'HL7 FHIR & API Security Capstone',
          summary:
            'Canadian point-of-care testing platform capstone uniting HL7 FHIR clinical interoperability, a typed Python FastAPI backend, PostgreSQL persistence, and structured API security verification.',
          highlights: [
            'HL7 FHIR resource modeling and payload validation for diagnostic workflows',
            'Python FastAPI service layer backed by relational PostgreSQL schemas',
            'Endpoint security testing covering authentication boundaries and input integrity',
          ],
          stack: ['HL7 FHIR', 'Python', 'FastAPI', 'PostgreSQL', 'API Security'],
        },
      ],
      archive: {
        heading: 'Earlier Web Engineering Archive (2018–2024)',
        subtitle:
          'Selected full-stack, broadcast Smart TV, and e-commerce builds completed prior to transitioning into defensive security.',
        toggleExpand: 'Show archive',
        toggleCollapse: 'Hide archive',
        countLabel: '8 builds',
        items: [
          {
            id: 'primera-fila',
            title: 'Primera Fila E-Commerce Portal',
            description:
              'Cine Colombia ticketing portal UX and front-end engineering integrated with AudienceView CMS.',
            stack: 'HTML · CSS · JS · AudienceView CMS',
            source: 'Behance',
            url: 'https://www.behance.net/gallery/172896245/Primera-Fila-Cine-Colombia',
            linkLabel: 'Behance Case Study',
          },
          {
            id: 'rcn-smart-tv',
            title: 'Canal RCN Smart TV App',
            description:
              'Broadcast Smart TV application and digital platform UX built with React and Node.js.',
            stack: 'React · Node.js',
            source: 'Behance',
            url: 'https://www.behance.net/gallery/172957505/Ventas-internacionales-RCN',
            linkLabel: 'Behance Case Study',
          },
          {
            id: 'performance-parts',
            title: 'Performance Parts CA',
            description:
              'Figma prototype and responsive web MVP for an automotive e-commerce catalog.',
            stack: 'HTML · CSS · JS · Figma',
            source: 'Figma',
            url: 'https://www.figma.com/proto/ByHZagYFUdJaYm35iBqQJD/Website-Re-design-PPC.?node-id=408-237&starting-point-node-id=177%3A697&scaling=scale-down',
            linkLabel: 'Figma Prototype',
          },
          {
            id: 'medical-directory',
            title: 'Medical Procedures App (MedLinked)',
            description:
              'Cross-border healthcare procedure search platform built with C# and ASP.NET.',
            stack: 'C# · ASP.NET',
            source: 'GitHub',
            url: 'https://github.com/diegoarivera35/MedLinked',
            linkLabel: 'GitHub Repo',
          },
          {
            id: 'holidays-apis',
            title: 'Holidays APIs Explorer',
            description:
              'Node.js web app aggregating global holiday calendars and Wikipedia summaries.',
            stack: 'Node.js · REST APIs',
            source: 'Vercel',
            url: 'https://holidays-api-kohl.vercel.app',
            linkLabel: 'Live Demo (Vercel)',
          },
          {
            id: 'morning-routine',
            title: 'Morning Routine Web App',
            description:
              'Interactive daily routine estimator managing client-side state and timing in vanilla JS.',
            stack: 'HTML · CSS · JS',
            source: 'Vercel',
            url: 'https://morning-routine-diego-rivera-a-n015.vercel.app/',
            linkLabel: 'Live Demo (Vercel)',
          },
          {
            id: 'claw-machine',
            title: 'CSS/JS Claw Machine',
            description:
              'Interactive arcade micro-app exploring DOM state control and CSS keyframe animations.',
            stack: 'JavaScript · HTML · CSS',
            source: 'Vercel',
            url: 'https://claw-machine-beta.vercel.app/',
            linkLabel: 'Live Demo (Vercel)',
          },
          {
            id: 'vehicle-dataset',
            title: 'Vehicle Dataset Portal ("Paying with PHP")',
            description: 'Data-driven vehicle lookup web app built with PHP and SQL.',
            stack: 'PHP · SQL',
            source: 'Live Web',
            url: 'http://phpdatabase.great-site.net/index.php',
            linkLabel: 'Live Project',
          },
        ],
      },
    },
    stack: {
      heading: 'Technical Stack',
      subtitle:
        'Core detection engineering, security lab operations, cloud infrastructure, and full-stack software tooling.',
      columns: [
        {
          id: 'siem',
          title: 'SIEM & Detection',
          items: [
            'Splunk SPL',
            'Universal Forwarder',
            'Sysmon',
            'Event Logs 4625 / 4769 / 4104',
            'auditpol',
            'MITRE ATT&CK',
          ],
        },
        {
          id: 'lab',
          title: 'Security Lab',
          items: [
            'Active Directory',
            'Wireshark',
            'FlareVM',
            'Kali Linux',
            'Impacket',
            'NetExec',
          ],
        },
        {
          id: 'cloud',
          title: 'Cloud & Infra',
          items: [
            'AWS App Deployment & Cloud Security (AWS Certifications in Progress)',
            'Linux',
            'Docker',
            'Git',
            'Vercel',
          ],
        },
        {
          id: 'fullstack',
          title: 'Full-Stack Dev',
          items: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Node.js',
          ],
        },
      ],
    },
    credentials: {
      heading: 'Credentials & Timeline',
      subtitle:
        'Industry certifications paired with Canadian security operations, Colombian media engineering leadership, and industrial design foundations.',
      certificationsHeading: 'Certifications',
      verifyCredential: 'Verify Credential',
      inProgressNote: 'Active study track',
      timelineHeading: 'Experience & Education',
      certifications: [
        {
          id: 'cysa',
          name: 'CompTIA CySA+',
          code: 'CS0-003',
          status: 'Earned Sept 2026',
          detail: 'Security operations, threat detection, vulnerability management, and incident response.',
          variant: 'verified',
          verifyUrl: 'https://www.credly.com/badges/26ed0d31-6f2b-46c8-b7e1-58da35de5eb2',
        },
        {
          id: 'secplus',
          name: 'CompTIA Security+',
          code: 'SY0-701',
          status: 'Earned July 2026',
          detail: 'Core security architecture, identity governance, cryptography, and risk operations.',
          variant: 'verified',
          verifyUrl: 'https://www.credly.com/badges/d4e23016-29ac-43eb-b3d1-068c36ed6655',
        },
        {
          id: 'aws-track',
          name: 'AWS Cloud Security Track',
          code: 'AWS',
          status: 'In Progress 2026–2027',
          detail: 'Advancing IAM, CloudTrail detection, and cloud security architecture on top of prior AWS deployment experience.',
          variant: 'progress',
        },
      ],
      timeline: [
        {
          period: 'Apr 2026 – Present',
          role: 'Financial Services Analyst',
          organization: 'Tata Consultancy Services',
          location: 'Toronto, Canada',
          kind: 'Experience',
          description:
            'Enterprise identity and access management operations across Active Directory, Citrix, Zscaler, and Ivanti.',
        },
        {
          period: 'Jul – Dec 2025',
          role: 'Cybersecurity & Web Development Intern',
          organization: 'Virtual POCT',
          location: 'Toronto, Canada',
          kind: 'Experience',
          description:
            'Implemented HL7 FHIR clinical integration, Python FastAPI endpoints, PostgreSQL schemas, and API security validation.',
        },
        {
          period: '2025',
          role: 'Cyber Security Operations',
          organization: 'York University',
          location: 'Toronto, Canada',
          kind: 'Postgraduate',
          description:
            'Intensive training in SOC monitoring, SIEM detection engineering, incident triage, and defensive security operations.',
        },
        {
          period: '2024',
          role: 'Web Development',
          organization: 'Humber College',
          location: 'Toronto, Canada',
          kind: 'Postgraduate',
          description:
            'Full-stack web engineering covering React, TypeScript, relational databases, REST APIs, and cloud deployment.',
        },
        {
          period: 'Jul 2021 – Dec 2022',
          role: 'Web Developer, Designer & UX Specialist',
          organization: 'RCN TV',
          location: 'Bogotá, Colombia',
          kind: 'Experience',
          description:
            'Led web development and UX architecture for the Canal RCN Smart TV app and SEO improvements for RCN Noticias; designed and built the RCN Ventas Internacionales web platform (HTML, CSS, JS) and maintained the RCN Market e-commerce store on VTEX.',
        },
        {
          period: 'Sep 2015 – Sep 2020',
          role: 'Web Developer & Digital Marketing Coordinator',
          organization: 'Cine Colombia',
          location: 'Bogotá, Colombia',
          kind: 'Experience',
          description:
            'Managed the CMS and web operations for the Primera Fila ticketing and events portal, established sales portal metrics, coordinated cross-functional teams, and managed supplier and client communications.',
        },
        {
          period: '2004 – 2009',
          role: 'B.S. Industrial Design',
          organization: 'Universidad de los Andes',
          location: 'Bogotá, Colombia',
          kind: 'Degree',
          description:
            'Foundation in systems architecture, human-centered precision design, prototyping, and visual clarity.',
        },
      ],
    },
    contact: {
      heading: 'Contact',
      subtitle:
        'Open to Cybersecurity Analyst, SOC, Detection Engineering, and Cloud Security roles in Canada (Toronto / Hybrid / Remote) and Colombia (Bogotá / Remote).',
      locationLabel: 'Location',
      locationValue: 'Toronto, Canada • Bogotá, Colombia',
      locationNote: 'Open to roles in Canada & Colombia',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      copiedEmailAnnouncement: 'Email address copied to clipboard',
      whatsappLabel: 'WhatsApp',
      whatsappBadge: 'WhatsApp only',
      whatsappCta: 'Message on WhatsApp',
      whatsappUrl:
        'https://wa.me/14375534536?text=Hi%20Diego%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect%20about%20an%20opportunity.',
      githubLabel: 'GitHub',
      resumeHeading: 'Resume Downloads',
      resumeEnBtn: 'Download Resume (EN)',
      resumeEsBtn: 'Descargar Currículum (ES)',
      footerCopyright: '© 2026 Diego Alexander Rivera Acosta',
    },
  },
  es: {
    meta: {
      pageTitle: 'Diego Alexander Rivera Acosta | Analista SOC e Ingeniería de Detección',
      skipToContent: 'Saltar al contenido principal',
    },
    nav: {
      about: 'Sobre mí',
      detectionLab: 'Laboratorio',
      projects: 'Proyectos',
      techStack: 'Tecnologías',
      credentials: 'Credenciales',
      contact: 'Contacto',
      githubAria: 'Perfil de GitHub',
      languageAria: 'Cambiar idioma',
      menuOpenAria: 'Abrir menú de navegación',
      menuCloseAria: 'Cerrar menú de navegación',
    },
    hero: {
      badge: 'Analista SOC • Ingeniería de Detección • Seguridad en AWS',
      locationBadge: 'Toronto, Canadá • Bogotá, Colombia',
      locationAvailability: 'Disponible para roles en Canadá y Colombia',
      name: 'Diego Alexander Rivera Acosta',
      subtitle:
        'Del Diseño Industrial y más de 8 años en Ingeniería Web Full-Stack hacia Operaciones de Ciberseguridad, Ingeniería de Detección en Splunk SIEM y Seguridad en la Nube AWS.',
      primaryCta: 'Explorar Laboratorio',
      resumeLabel: 'Descargar Currículum',
      resumeEn: 'EN',
      resumeEs: 'ES',
      resumeEnAria: 'Descargar currículum en inglés (PDF)',
      resumeEsAria: 'Descargar currículum en español (PDF)',
      portraitAlt: 'Retrato de Diego Alexander Rivera Acosta',
    },
about: {
      heading: 'Sobre Mí',
      factsAria: 'Resumen del perfil',
      paragraphs: [
        'Estudié Diseño Industrial en la Universidad de los Andes en Bogotá, una base que marcó mi forma de entender a los usuarios y los sistemas, aunque mi carrera profesional se desarrolló por completo en el software. Durante más de ocho años desarrollé y operé sitios web de alto tráfico, plataformas de comercio electrónico y aplicaciones para Smart TV en empresas líderes de medios y entretenimiento en Colombia como Cine Colombia y RCN TV.',
        'Tras mudarme a Toronto y completar posgrados en Desarrollo Web (Humber College) y Operaciones de Ciberseguridad (York University), orienté mi experiencia en desarrollo hacia la seguridad defensiva y de aplicaciones: creación de detecciones en Splunk SIEM, endurecimiento de Active Directory, seguridad en APIs de salud HL7 FHIR y seguridad en la nube con AWS.',
        'Haber construido aplicaciones en producción desde cero me permite entender cómo falla el código y cómo se explotan las malas configuraciones. Hoy me enfoco en Seguridad de Aplicaciones (AppSec), Seguridad Cloud y Análisis de Ciberseguridad, roles donde mi trayectoria como desarrollador aporta valor desde el primer día en equipos de Canadá y Colombia.',
      ],
      facts: [
        {
          label: 'Ubicación y Disponibilidad',
          value: 'Toronto, Canadá • Bogotá, Colombia (Híbrido / Remoto)',
        },
        {
          label: 'Roles Objetivo',
          value: 'Seguridad de Aplicaciones (AppSec), Seguridad Cloud, Analista de Ciberseguridad',
        },
        {
          label: 'Trayectoria',
          value: '8+ años en desarrollo web y apps + Diseño Industrial',
        },
        {
          label: 'Idiomas',
          value: 'Inglés (Fluido) • Español (Nativo)',
        },
      ],
    },
    console: {
      windowTitle: 'Splunk Enterprise • Búsqueda y Reportes',
      searchScope: 'index=main • DC01 / WKSTN01',
      tablistAria: 'Reglas de detección SPL en Splunk',
      tableCaption: 'Resultados simulados de alerta en Splunk para la regla seleccionada',
      copySpl: 'Copiar SPL',
      copied: 'SPL Copiado',
      copiedAnnouncement: 'Consulta SPL copiada al portapapeles',
      tacticLabel: 'Táctica MITRE',
      dataSourceLabel: 'Fuente de Datos',
      hostLabel: 'Host Objetivo',
      eventIdLabel: 'ID de Evento',
      alertOutputLabel: 'Salida Simulada de Alerta',
      tabs: [
        {
          id: 'kerberoasting',
          label: 'T1558.003 • Kerberoasting',
          mitreId: 'T1558.003',
          technique: 'Kerberoasting (Degradación RC4-HMAC)',
          tactic: 'Acceso a Credenciales',
          eventCode: 'EventCode=4769',
          targetHost: 'DC01 (Windows Server 2022)',
          dataSource: 'WinEventLog:Security',
          summary:
            'Detecta solicitudes de tickets Kerberos TGS cifrados con RC4-HMAC (0x17) dirigidas a la cuenta de servicio svc_sql en DC01.',
          spl: KERBEROASTING_SPL,
          alertSeverity: 'ALTA',
          alertTitle: 'Solicitud de Ticket TGS con Cifrado RC4-HMAC Detectada',
          outputColumns: ['host', 'Service_Name', 'Cifrado', 'src_ip', 'conteo'],
          outputRows: [['DC01', 'svc_sql', '0x17 (RC4-HMAC)', '192.168.1.30', '3']],
        },
        {
          id: 'smb-spray',
          label: 'T1110.003 • SMB Spray',
          mitreId: 'T1110.003',
          technique: 'Password Spraying sobre SMB',
          tactic: 'Acceso a Credenciales',
          eventCode: 'EventCode=4625',
          targetHost: 'DC01 (auditpol Activo)',
          dataSource: 'WinEventLog:Security (Logon_Type=3)',
          summary:
            'Correlaciona fallos de inicio de sesión de red en ventanas de 5 minutos para detectar ataques horizontales contra 3 o más cuentas únicas.',
          spl: SMB_SPRAY_SPL,
          alertSeverity: 'ALTA',
          alertTitle: 'Umbral de Password Spray SMB Superado',
          outputColumns: ['_time (5m)', 'IP_Origen', 'cuentas_únicas', 'intentos_fallidos', 'host'],
          outputRows: [['14:20:00', '192.168.1.30', '6', '18', 'DC01']],
        },
        {
          id: 'encoded-ps',
          label: 'T1059.001 • PS Codificado',
          mitreId: 'T1059.001',
          technique: 'Bloque de Script PowerShell Codificado',
          tactic: 'Ejecución',
          eventCode: 'EventCode=4104',
          targetHost: 'WKSTN01 (Windows 11)',
          dataSource: 'PowerShell/Operational',
          summary:
            'Captura cargas PowerShell ofuscadas en Base64 mediante Script Block Logging en WKSTN01 y extrae el bloque para desofuscación inmediata.',
          spl: ENCODED_PS_SPL,
          alertSeverity: 'MEDIA',
          alertTitle: 'Bloque de Script PowerShell Ofuscado Extraído',
          outputColumns: ['host', 'EventCode', 'Indicador', 'Acción Decodificada'],
          outputRows: [
            ['WKSTN01', '4104', '-EncodedCommand', 'Carga IEX / Recon Desofuscada'],
          ],
        },
      ],
    },
    lab: {
      heading: 'Laboratorio de Detección en Active Directory y Splunk SIEM',
      subtitle:
        'Entorno integral de simulación de adversarios e ingeniería de telemetría sobre un dominio Active Directory aislado, validado con ataques reales desde Kali Linux y reportes SPL mapeados a MITRE ATT&CK.',
      repoCta: 'Ver Repositorio en GitHub',
      architectureTitle: 'Arquitectura de Telemetría del Laboratorio',
      nodes: {
        kali: {
          name: 'Kali Linux',
          role: 'Host Adversario',
          meta: '192.168.1.30 • Impacket / NetExec',
        },
        dc01: {
          name: 'DC01',
          role: 'Controlador de Dominio',
          meta: 'Windows Server 2022 • auditpol + UF',
        },
        wkstn01: {
          name: 'WKSTN01',
          role: 'Estación de Dominio',
          meta: 'Windows 11 • Sysmon XML + PS 4104',
        },
        splunk: {
          name: 'Splunk Enterprise',
          role: 'Indexador SIEM y Búsqueda',
          meta: 'index=main • +20,000 Eventos',
        },
      },
      flowAttackLabel: 'Kerberoasting, SMB Spray y PS Codificado',
      flowTelemetryLabel: 'Universal Forwarders (9997/TCP)',
      highlights: [
        {
          metric: '+20,000 eventos',
          title: 'Canal Completo de Telemetría en Endpoints y DC',
          description:
            'Despliegue de Splunk Universal Forwarders con inputs.conf personalizado, configuración Sysmon XML y PowerShell Script Block Logging en DC01 y WKSTN01.',
        },
        {
          metric: 'Corrección 4625',
          title: 'Solución de Punto Ciego en Windows Server 2022',
          description:
            'Diagnóstico de ausencia de eventos de fallo SMB en DC01 y aplicación de Políticas Avanzadas de Auditoría con auditpol para restaurar visibilidad de EventCode=4625.',
        },
        {
          metric: '3 detecciones MITRE',
          title: 'Reportes SPL Validados Ante Ataques Reales',
          description:
            'Creación de reglas SPL repetibles mapeadas a T1558.003, T1110.003 y T1059.001, comprobadas frente a ejecuciones con Impacket, NetExec y PowerShell en Base64.',
        },
      ],
      galleryHeading: 'Evidencia del Laboratorio y Reportes de Detección',
      gallerySubtext: 'Selecciona cualquier captura para inspeccionarla en alta resolución.',
      openLightboxLabel: 'Inspeccionar captura',
      lightboxClose: 'Cerrar',
      lightboxPrev: 'Imagen anterior',
      lightboxNext: 'Imagen siguiente',
      lightboxOpenRaw: 'Abrir imagen original',
      lightboxImageFallback: 'Vista previa no disponible sin conexión. Abre la captura en GitHub.',
      screenshots: [
        {
          id: '01',
          step: '01',
          filename: '01-wkstn01-health.jpg',
          url: `${SCREENSHOT_BASE}/01-wkstn01-health.jpg`,
          phase: 'Configuración',
          title: 'Estado de Dominio y Forwarder en WKSTN01',
          caption:
            'Verificación base de unión al dominio, servicio Sysmon y conectividad de Universal Forwarder en WKSTN01.',
        },
        {
          id: '02',
          step: '02',
          filename: '02-splunk-ingestion.png',
          url: `${SCREENSHOT_BASE}/02-splunk-ingestion.png`,
          phase: 'Ingesta SIEM',
          title: 'Ingesta de Eventos en Splunk Enterprise',
          caption:
            'Más de 20,000 eventos de Seguridad de Windows, Sysmon y PowerShell indexados correctamente en index=main.',
        },
        {
          id: '03',
          step: '03',
          filename: '03-inputs-conf.png',
          url: `${SCREENSHOT_BASE}/03-inputs-conf.png`,
          phase: 'Telemetría',
          title: 'Configuración inputs.conf del Forwarder',
          caption:
            'Estanzas específicas para recolectar registros de Seguridad, Sysmon Operacional y bloques de script de PowerShell.',
        },
        {
          id: '04',
          step: '04',
          filename: '04-kerberoasting-kali.jpg',
          url: `${SCREENSHOT_BASE}/04-kerberoasting-kali.jpg`,
          phase: 'Ataque T1558.003',
          title: 'Ejecución de Kerberoasting desde Kali',
          caption:
            'Ejecución de Impacket GetUserSPNs.py desde 192.168.1.30 solicitando un ticket TGS RC4-HMAC para svc_sql en DC01.',
        },
        {
          id: '05',
          step: '05',
          filename: '05-splunk-kerberoasting-report.png',
          url: `${SCREENSHOT_BASE}/05-splunk-kerberoasting-report.png`,
          phase: 'Detección T1558.003',
          title: 'Reporte SPL de Kerberoasting en Splunk',
          caption:
            'Detección sobre EventCode=4769 evidenciando degradación a cifrado 0x17 RC4-HMAC sobre svc_sql en DC01.',
        },
        {
          id: '06',
          step: '06',
          filename: '06-password-spray-kali.png',
          url: `${SCREENSHOT_BASE}/06-password-spray-kali.png`,
          phase: 'Ataque T1110.003',
          title: 'Password Spray SMB desde Kali',
          caption:
            'Prueba horizontal de credenciales SMB con NetExec contra cuentas del dominio desde 192.168.1.30.',
        },
        {
          id: '07',
          step: '07',
          filename: '07-splunk-password-spray-report.png',
          url: `${SCREENSHOT_BASE}/07-splunk-password-spray-report.png`,
          phase: 'Detección T1110.003',
          title: 'Reporte SPL de SMB Spray en Splunk',
          caption:
            'Correlación de EventCode=4625 (Logon_Type=3) tras aplicar auditpol, alertando cuando unique_accounts >= 3 en 5 minutos.',
        },
        {
          id: '08',
          step: '08',
          filename: '08-encoded-powershell-wkstn01.png',
          url: `${SCREENSHOT_BASE}/08-encoded-powershell-wkstn01.png`,
          phase: 'Ataque T1059.001',
          title: 'PowerShell Codificado en WKSTN01',
          caption:
            'Simulación de ejecución de comandos PowerShell codificados en Base64 en la estación Windows 11 WKSTN01.',
        },
        {
          id: '09',
          step: '09',
          filename: '09-splunk-encoded-powershell-report.png',
          url: `${SCREENSHOT_BASE}/09-splunk-encoded-powershell-report.png`,
          phase: 'Detección T1059.001',
          title: 'Reporte SPL de PowerShell Codificado',
          caption:
            'Alerta de EventCode=4104 mediante Script Block Logging aislando y desofuscando la telemetría de ejecución.',
        },
      ],
    },
    projects: {
      heading: 'Proyectos Full-Stack y Seguridad en Salud',
      subtitle:
        'Aplicaciones web clínicas y de salud construidas con arquitectura limpia de interfaz e ingeniería de APIs orientada a la seguridad.',
      items: [
        {
          id: 'roma-v',
          title: 'Roma V GastroPed',
          role: 'PWA Clínica Bilingüe de Gastroenterología Pediátrica',
          summary:
            'Aplicación Web Progresiva diseñada primero para móvil que apoya flujos clínicos de gastroenterología pediátrica con criterios diagnósticos Roma V, cambio instantáneo ES/EN, alternador entre modo clínico e investigación y compuerta PIN de demostración.',
          highlights: [
            'Criterios diagnósticos Roma V estructurados para consulta clínica ágil',
            'Alternador entre modo clínico y modo investigación con vistas dedicadas',
            'Compuerta de acceso con PIN de demostración desplegada en Vercel',
          ],
          stack: ['React', 'Vite', 'Tailwind CSS', 'PWA', 'Bilingüe ES/EN', 'Vercel'],
        },
        {
          id: 'mana-poct',
          title: 'Plataforma de Salud MANA POCT',
          role: 'Proyecto Final de Integración HL7 FHIR y Seguridad API',
          summary:
            'Proyecto final para una plataforma canadiense de pruebas en punto de atención que integra interoperabilidad clínica HL7 FHIR, backend en Python FastAPI, base de datos PostgreSQL y validación de seguridad de APIs.',
          highlights: [
            'Modelado de recursos HL7 FHIR y validación de cargas para flujos diagnósticos',
            'Capa de servicios en Python FastAPI respaldada por esquemas en PostgreSQL',
            'Pruebas de seguridad en endpoints validando autenticación e integridad de entradas',
          ],
          stack: ['HL7 FHIR', 'Python', 'FastAPI', 'PostgreSQL', 'Seguridad API'],
        },
      ],
      archive: {
        heading: 'Archivo Anterior de Ingeniería Web (2018–2024)',
        subtitle:
          'Selección de desarrollos full-stack, Smart TV y comercio electrónico previos a mi transición hacia seguridad defensiva.',
        toggleExpand: 'Ver archivo',
        toggleCollapse: 'Ocultar archivo',
        countLabel: '8 proyectos',
        items: [
          {
            id: 'primera-fila',
            title: 'Portal E-Commerce Primera Fila',
            description:
              'Ingeniería front-end y UX para el portal de boletería de Cine Colombia integrado con AudienceView CMS.',
            stack: 'HTML · CSS · JS · AudienceView CMS',
            source: 'Behance',
            url: 'https://www.behance.net/gallery/172896245/Primera-Fila-Cine-Colombia',
            linkLabel: 'Caso en Behance',
          },
          {
            id: 'rcn-smart-tv',
            title: 'App Smart TV Canal RCN',
            description:
              'Aplicación de televisión inteligente y plataforma digital desarrolladas con React y Node.js.',
            stack: 'React · Node.js',
            source: 'Behance',
            url: 'https://www.behance.net/gallery/172957505/Ventas-internacionales-RCN',
            linkLabel: 'Caso en Behance',
          },
          {
            id: 'performance-parts',
            title: 'Performance Parts CA',
            description:
              'Prototipo en Figma y MVP web responsivo para catálogo automotriz de comercio electrónico.',
            stack: 'HTML · CSS · JS · Figma',
            source: 'Figma',
            url: 'https://www.figma.com/proto/ByHZagYFUdJaYm35iBqQJD/Website-Re-design-PPC.?node-id=408-237&starting-point-node-id=177%3A697&scaling=scale-down',
            linkLabel: 'Prototipo Figma',
          },
          {
            id: 'medical-directory',
            title: 'App de Procedimientos Médicos (MedLinked)',
            description:
              'Plataforma transfronteriza de búsqueda de procedimientos de salud construida con C# y ASP.NET.',
            stack: 'C# · ASP.NET',
            source: 'GitHub',
            url: 'https://github.com/diegoarivera35/MedLinked',
            linkLabel: 'Repositorio GitHub',
          },
          {
            id: 'holidays-apis',
            title: 'Explorador de APIs de Festivos',
            description:
              'Aplicación web en Node.js que integra calendarios globales de festivos y resúmenes de Wikipedia.',
            stack: 'Node.js · APIs REST',
            source: 'Vercel',
            url: 'https://holidays-api-kohl.vercel.app',
            linkLabel: 'Demo en Vivo (Vercel)',
          },
          {
            id: 'morning-routine',
            title: 'App Web de Rutina Matutina',
            description:
              'Estimador interactivo de rutina diaria con manejo de estado y tiempos en JavaScript puro.',
            stack: 'HTML · CSS · JS',
            source: 'Vercel',
            url: 'https://morning-routine-diego-rivera-a-n015.vercel.app/',
            linkLabel: 'Demo en Vivo (Vercel)',
          },
          {
            id: 'claw-machine',
            title: 'Máquina de Garra CSS/JS',
            description:
              'Microaplicación interactiva de control del DOM y animaciones con keyframes en CSS.',
            stack: 'JavaScript · HTML · CSS',
            source: 'Vercel',
            url: 'https://claw-machine-beta.vercel.app/',
            linkLabel: 'Demo en Vivo (Vercel)',
          },
          {
            id: 'vehicle-dataset',
            title: 'Portal de Dataset de Vehículos ("Paying with PHP")',
            description: 'Aplicación web de consulta vehicular orientada a datos en PHP y SQL.',
            stack: 'PHP · SQL',
            source: 'Web',
            url: 'http://phpdatabase.great-site.net/index.php',
            linkLabel: 'Ver Proyecto',
          },
        ],
      },
    },
    stack: {
      heading: 'Stack Tecnológico',
      subtitle:
        'Herramientas clave en ingeniería de detección, laboratorios de seguridad, infraestructura en la nube y desarrollo full-stack.',
      columns: [
        {
          id: 'siem',
          title: 'SIEM y Detección',
          items: [
            'Splunk SPL',
            'Universal Forwarder',
            'Sysmon',
            'Logs de Eventos 4625 / 4769 / 4104',
            'auditpol',
            'MITRE ATT&CK',
          ],
        },
        {
          id: 'lab',
          title: 'Laboratorio de Seguridad',
          items: [
            'Active Directory',
            'Wireshark',
            'FlareVM',
            'Kali Linux',
            'Impacket',
            'NetExec',
          ],
        },
        {
          id: 'cloud',
          title: 'Nube e Infraestructura',
          items: [
            'Despliegue y Seguridad en AWS (Certificaciones AWS en Progreso)',
            'Linux',
            'Docker',
            'Git',
            'Vercel',
          ],
        },
        {
          id: 'fullstack',
          title: 'Desarrollo Full-Stack',
          items: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Node.js',
          ],
        },
      ],
    },
    credentials: {
      heading: 'Credenciales y Trayectoria',
      subtitle:
        'Certificaciones verificadas junto con experiencia en operaciones de seguridad en Canadá, ingeniería web para medios en Colombia y base en diseño industrial.',
      certificationsHeading: 'Certificaciones',
      verifyCredential: 'Verificar Credencial',
      inProgressNote: 'Ruta activa de estudio',
      timelineHeading: 'Experiencia y Educación',
      certifications: [
        {
          id: 'cysa',
          name: 'CompTIA CySA+',
          code: 'CS0-003',
          status: 'Obtenida Sept 2026',
          detail: 'Operaciones de seguridad, detección de amenazas, gestión de vulnerabilidades y respuesta a incidentes.',
          variant: 'verified',
          verifyUrl: 'https://www.credly.com/badges/26ed0d31-6f2b-46c8-b7e1-58da35de5eb2',
        },
        {
          id: 'secplus',
          name: 'CompTIA Security+',
          code: 'SY0-701',
          status: 'Obtenida Julio 2026',
          detail: 'Arquitectura de seguridad, gobierno de identidades, criptografía y gestión de riesgos.',
          variant: 'verified',
          verifyUrl: 'https://www.credly.com/badges/d4e23016-29ac-43eb-b3d1-068c36ed6655',
        },
        {
          id: 'aws-track',
          name: 'Ruta AWS Cloud Security',
          code: 'AWS',
          status: 'En Progreso 2026–2027',
          detail: 'Profundización en IAM, detección con CloudTrail y arquitectura segura sobre experiencia previa desplegando aplicaciones en AWS.',
          variant: 'progress',
        },
      ],
      timeline: [
        {
          period: 'Abr 2026 – Presente',
          role: 'Analista de Servicios Financieros',
          organization: 'Tata Consultancy Services',
          location: 'Toronto, Canadá',
          kind: 'Experiencia',
          description:
            'Operaciones empresariales de identidad y control de accesos en Active Directory, Citrix, Zscaler e Ivanti.',
        },
        {
          period: 'Jul – Dic 2025',
          role: 'Pasante de Ciberseguridad y Desarrollo Web',
          organization: 'Virtual POCT',
          location: 'Toronto, Canadá',
          kind: 'Experiencia',
          description:
            'Integración clínica HL7 FHIR, desarrollo en Python FastAPI, PostgreSQL y validación de seguridad de APIs.',
        },
        {
          period: '2025',
          role: 'Operaciones de Ciberseguridad',
          organization: 'York University',
          location: 'Toronto, Canadá',
          kind: 'Posgrado',
          description:
            'Formación intensiva en monitoreo SOC, ingeniería de detección SIEM, triaje de incidentes y defensa operativa.',
        },
        {
          period: '2024',
          role: 'Desarrollo Web',
          organization: 'Humber College',
          location: 'Toronto, Canadá',
          kind: 'Posgrado',
          description:
            'Ingeniería web full-stack con React, TypeScript, bases de datos relacionales, APIs REST y despliegue en la nube.',
        },
        {
          period: 'Jul 2021 – Dic 2022',
          role: 'Desarrollador Web, Diseñador y Especialista UX',
          organization: 'RCN TV',
          location: 'Bogotá, Colombia',
          kind: 'Experiencia',
          description:
            'Lideré el desarrollo web y la arquitectura UX de la aplicación Smart TV de Canal RCN y mejoras SEO en RCN Noticias; diseñé y construí la plataforma web de RCN Ventas Internacionales (HTML, CSS, JS) y mantuve la tienda e-commerce RCN Market en VTEX.',
        },
        {
          period: 'Sep 2015 – Sep 2020',
          role: 'Desarrollador Web y Coordinador de Marketing Digital',
          organization: 'Cine Colombia',
          location: 'Bogotá, Colombia',
          kind: 'Experiencia',
          description:
            'Administré el CMS y la operación web del portal de boletería y eventos Primera Fila, establecí métricas del portal de ventas, coordiné equipos multidisciplinarios y gestioné la comunicación con proveedores y clientes.',
        },
        {
          period: '2004 – 2009',
          role: 'Pregrado en Diseño Industrial',
          organization: 'Universidad de los Andes',
          location: 'Bogotá, Colombia',
          kind: 'Título',
          description:
            'Base en arquitectura de sistemas, diseño de precisión centrado en el usuario, prototipado y claridad visual.',
        },
      ],
    },
    contact: {
      heading: 'Contacto',
      subtitle:
        'Disponible para roles de Analista de Ciberseguridad, SOC, Ingeniería de Detección y Seguridad Cloud en Canadá (Toronto / Híbrido / Remoto) y Colombia (Bogotá / Remoto).',
      locationLabel: 'Ubicación',
      locationValue: 'Toronto, Canadá • Bogotá, Colombia',
      locationNote: 'Disponible para roles en Canadá y Colombia',
      emailLabel: 'Correo',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Copiado',
      copiedEmailAnnouncement: 'Correo electrónico copiado al portapapeles',
      whatsappLabel: 'WhatsApp',
      whatsappBadge: 'Solo WhatsApp',
      whatsappCta: 'Escribir por WhatsApp',
      whatsappUrl:
        'https://wa.me/14375534536?text=Hola%20Diego%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte%20por%20una%20oportunidad.',
      githubLabel: 'GitHub',
      resumeHeading: 'Descargar Currículum',
      resumeEnBtn: 'Download Resume (EN)',
      resumeEsBtn: 'Descargar Currículum (ES)',
      footerCopyright: '© 2026 Diego Alexander Rivera Acosta',
    },
  },
};
