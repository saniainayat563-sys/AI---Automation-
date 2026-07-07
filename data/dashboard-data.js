/* Fallback in-memory copy of sample_dashboard.json — used automatically when the
   page is opened directly (file://) and fetch() is blocked by the browser.
   Keep this file in sync with data/sample_dashboard.json. */
window.__DASHBOARD_FALLBACK = {
  "kpis": {
    "totalLeads": {
      "value": 1284,
      "delta": "+12.5% vs last month",
      "trend": "up"
    },
    "qualifiedLeads": {
      "value": 420,
      "delta": "+4.2% quality boost",
      "trend": "up"
    },
    "activeProposals": {
      "value": 15,
      "delta": "8 awaiting signature",
      "trend": "flat"
    },
    "pendingTasks": {
      "value": 8,
      "delta": "Needs attention",
      "trend": "down"
    }
  },
  "revenueTrend": {
    "labels": [
      "Oct 1",
      "Oct 3",
      "Oct 6",
      "Oct 9",
      "Oct 12",
      "Oct 15",
      "Oct 18",
      "Oct 20"
    ],
    "revenue": [
      220,
      260,
      300,
      340,
      310,
      380,
      420,
      460
    ],
    "leads": [
      140,
      180,
      160,
      220,
      240,
      260,
      300,
      340
    ]
  },
  "leadAcquisition30d": [
    12,
    18,
    15,
    22,
    19,
    25,
    28,
    24,
    30,
    27,
    33,
    31,
    36,
    34,
    40,
    38,
    44,
    41,
    47,
    45,
    50,
    48,
    54,
    52,
    58,
    55,
    61,
    59,
    64,
    62
  ],
  "automationWorkflows": [
    {
      "name": "Lead Scoring",
      "status": "High Confidence",
      "state": "active"
    },
    {
      "name": "Email Sequence",
      "status": "Engaged",
      "state": "active"
    },
    {
      "name": "Ad Optimization",
      "status": "Running",
      "state": "running"
    }
  ],
  "recommendations": [
    {
      "name": "Lead Scoring",
      "detail": "3 actionable items to place"
    },
    {
      "name": "Email Sequence",
      "detail": "Engaged active leads"
    },
    {
      "name": "Ad Optimization",
      "detail": "Run optimization running"
    }
  ],
  "recentActivity": [
    {
      "text": "Lead Scoring flagged 3 high-confidence leads",
      "time": "10-15 hours ago"
    },
    {
      "text": "Email Sequence engaged with 12 active leads",
      "time": "18 hours ago"
    },
    {
      "text": "Real-Time Activity synced automation logs",
      "time": "1 day ago"
    }
  ],
  "quickActions": [
    {
      "title": "New Lead",
      "subtitle": "Manual data entry"
    },
    {
      "title": "Generate Proposal",
      "subtitle": "AI-assisted drafting"
    }
  ],
  "urgentFollowUps": [
    {
      "client": "Acme Solutions",
      "contact": "Sarah Jenkins",
      "lastActivity": "2 hours ago",
      "priority": "High",
      "probability": 85
    },
    {
      "client": "Global Kinematics",
      "contact": "David Chen",
      "lastActivity": "5 hours ago",
      "priority": "Medium",
      "probability": 62
    },
    {
      "client": "Nexus Digital",
      "contact": "Emily Watson",
      "lastActivity": "Yesterday",
      "priority": "Medium",
      "probability": 45
    }
  ],
  "pipelineStats": {
    "conversionRate": "24.8%",
    "conversionDelta": "+12%",
    "avgResponseTime": "14m",
    "responseDelta": "-5m",
    "totalPipelineValue": "$1.2M",
    "pipelineDelta": "Stable"
  }
};
