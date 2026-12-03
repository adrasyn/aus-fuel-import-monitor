# Australian Fuel Import Monitor

Archived monitor of oil and liquid fuel tankers en route to Australia. The last published data is retained. Live collection was switched off on 4 December 2026 because AISStream is winding down.

## Setup

### Prerequisites
- Node.js 20+
- Python 3.12+

### Install
```bash
npm install
pip install -r pipeline/requirements.txt
```

### Run locally
```bash
npm run dev
```

### Historical pipeline (not scheduled)
```bash
export AISSTREAM_API_KEY=your_key_here
python -m pipeline.orchestrator
```

## Deployment

The static site still deploys to GitHub Pages. The separate Nightly Data Update workflow is disabled; deploys do not collect or change data.

### Custom domain
1. Add your domain in GitHub repo Settings → Pages → Custom domain
2. Create a CNAME DNS record pointing to `<username>.github.io`
3. GitHub provides free HTTPS via Let's Encrypt
