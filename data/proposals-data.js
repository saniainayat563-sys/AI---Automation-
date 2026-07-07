/* Fallback in-memory copy of sample_proposals.json — used automatically when the
   page is opened directly (file://) and fetch() is blocked by the browser.
   Keep this file in sync with data/sample_proposals.json. */
window.__PROPOSALS_FALLBACK = [
  {
    "id": "PR-2024-0812",
    "leadId": "LD-1004",
    "clientName": "Acme Solutions",
    "title": "Custom AI Automation Proposal for Acme Solutions",
    "subtitle": "Accelerating operational efficiency through intelligent agent-based automation and real-time communication stacks.",
    "problem": "Current manual processing of client inquiries leads to a 14-hour average response time, resulting in a 22% lead abandonment rate. Siloed communication data makes it impossible to provide consistent customer support across regional teams.",
    "solution": "Implementing a zero-latency autonomous agent layer that handles 85% of routine inquiries instantly. By centralizing knowledge in a custom fine-tuned AI engine, we ensure brand consistency and 24/7 availability across the WhatsApp ecosystem.",
    "tools": [
      {
        "name": "WhatsApp Business API",
        "description": "Scalable official integration for enterprise messaging and secure data handling."
      },
      {
        "name": "Custom AI Agent",
        "description": "Proprietary retrieval-augmented model trained on your corporate documents and policy manuals."
      },
      {
        "name": "CRM Sync Layer",
        "description": "Two-way sync of lead and conversation data with the internal leads dashboard."
      },
      {
        "name": "Analytics Dashboard",
        "description": "Live reporting on response time, resolution rate, and customer satisfaction."
      }
    ],
    "timeline": [
      {
        "week": 1,
        "title": "Discovery & Audit",
        "description": "Data mapping & knowledge base extraction."
      },
      {
        "week": 2,
        "title": "Agent Training",
        "description": "Model architecture development & fine-tuning."
      },
      {
        "week": 3,
        "title": "API Integration",
        "description": "WhatsApp API connection & staging tests."
      },
      {
        "week": 4,
        "title": "Deployment",
        "description": "Live rollout and staff dashboard training."
      }
    ],
    "costEstimate": [
      {
        "item": "Discovery & Solution Design",
        "cost": 800
      },
      {
        "item": "Agent Development & Training",
        "cost": 2400
      },
      {
        "item": "API Integration & QA",
        "cost": 1200
      },
      {
        "item": "Deployment & Team Training",
        "cost": 600
      },
      {
        "item": "First Month Support (included)",
        "cost": 0
      }
    ],
    "totalCost": 5000,
    "status": "Awaiting Signature"
  },
  {
    "id": "PR-2024-0813",
    "leadId": "LD-1010",
    "clientName": "FinServe Plus",
    "title": "Custom AI Automation Proposal for FinServe Plus",
    "subtitle": "Enterprise-grade document intake automation with a full compliance audit trail.",
    "problem": "Manual document intake across five regional branches causes processing delays of up to 3 days per client file, with inconsistent compliance logging that increases audit risk.",
    "solution": "Deploy an AI-assisted document intake pipeline that classifies, extracts, and validates client documents automatically, routing exceptions to compliance officers and maintaining a complete, timestamped audit trail.",
    "tools": [
      {
        "name": "Document AI Extraction",
        "description": "Automated OCR and field extraction for structured and unstructured documents."
      },
      {
        "name": "Compliance Rules Engine",
        "description": "Configurable validation rules mapped to internal policy requirements."
      },
      {
        "name": "Secure Data Vault",
        "description": "Encrypted storage with role-based access control."
      },
      {
        "name": "Audit Dashboard",
        "description": "Real-time visibility into processing status and exception queues."
      }
    ],
    "timeline": [
      {
        "week": 1,
        "title": "Compliance Mapping",
        "description": "Document types & rule requirements gathered."
      },
      {
        "week": 2,
        "title": "Pipeline Build",
        "description": "Extraction and validation pipeline development."
      },
      {
        "week": 3,
        "title": "Branch Pilot",
        "description": "Pilot rollout at one branch with monitoring."
      },
      {
        "week": 4,
        "title": "Full Rollout",
        "description": "Rollout across all branches with training."
      }
    ],
    "costEstimate": [
      {
        "item": "Compliance Discovery",
        "cost": 1500
      },
      {
        "item": "Pipeline Development",
        "cost": 6000
      },
      {
        "item": "Pilot & QA",
        "cost": 2000
      },
      {
        "item": "Full Rollout & Training",
        "cost": 2500
      }
    ],
    "totalCost": 12000,
    "status": "Draft"
  }
];
