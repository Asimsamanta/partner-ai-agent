const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const step = parseInt(req.query.step || '1', 10);
  const name = req.query.name || 'Acme Global Enterprises';
  const email = req.query.email || 'onboarding@acmeglobal.com';
  const address = req.query.address || '100 Innovation Way, Suite 400';
  const taxId = req.query.taxId || 'TX-987654321';
  const entityType = req.query.entityType || 'Corporation';
  const signerName = req.query.signerName || 'Alex Morgan';
  const executionId = req.query.executionId || 'EXEC_DEMO_001';

  const steps = [
    { num: 1, label: 'Portal Login' },
    { num: 2, label: 'Registered Office' },
    { num: 3, label: 'Organization & Tax' },
    { num: 4, label: 'Identity Auth' },
    { num: 5, label: 'Agreement' },
    { num: 6, label: 'Final Submission' },
  ];

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Partner Portal Onboarding Automation - Step ${step}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; background: #0f172a; color: #f8fafc; }
    .glass { background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
  </style>
</head>
<body class="min-h-screen flex flex-col justify-between p-6 bg-slate-950">

  <!-- Header -->
  <header class="max-w-4xl w-full mx-auto glass rounded-2xl p-4 flex items-center justify-between shadow-xl mb-6 border border-slate-800">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg">
        PP
      </div>
      <div>
        <h1 class="text-lg font-bold text-white tracking-tight">Partner Onboarding Portal</h1>
        <p class="text-xs text-slate-400">Automated Enterprise Portal • Execution ID: <span class="font-mono text-cyan-400">${executionId}</span></p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
      <span class="text-xs font-semibold text-emerald-400">Playwright Live Context</span>
    </div>
  </header>

  <!-- Step Stepper Progress -->
  <div class="max-w-4xl w-full mx-auto mb-8">
    <div class="grid grid-cols-6 gap-2">
      ${steps.map(s => `
        <div class="flex flex-col items-center p-2 rounded-xl border text-center transition-all ${
          s.num === step
            ? 'bg-cyan-950/80 border-cyan-500 text-cyan-300 ring-2 ring-cyan-500/30'
            : s.num < step
            ? 'bg-slate-900/90 border-emerald-500/50 text-emerald-400'
            : 'bg-slate-900/40 border-slate-800 text-slate-500'
        }">
          <span class="text-xs font-bold">${s.num < step ? '✓' : `0${s.num}`}</span>
          <span class="text-[10px] font-medium truncate w-full mt-0.5">${s.label}</span>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Main Content Card -->
  <main class="max-w-4xl w-full mx-auto glass rounded-2xl p-8 shadow-2xl border border-slate-800 mb-6 flex-1">
    
    ${step === 1 ? `
      <div class="space-y-6">
        <div class="border-b border-slate-800 pb-4">
          <h2 class="text-xl font-bold text-white">Step 1: Secure Portal Authentication</h2>
          <p class="text-sm text-slate-400">Authenticating Playwright automation bot credentials...</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Service Account Email</label>
            <input type="text" value="automation-bot@partnerportal.com" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Session Token</label>
            <input type="password" value="••••••••••••••••••••" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
          </div>
        </div>
        <div class="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">✓</div>
          <div>
            <h4 class="text-sm font-semibold text-emerald-400">OAuth 2.0 Token Handshake Complete</h4>
            <p class="text-xs text-emerald-300/80">Authorized session active for ${name}.</p>
          </div>
        </div>
      </div>
    ` : ''}

    ${step === 2 ? `
      <div class="space-y-6">
        <div class="border-b border-slate-800 pb-4">
          <h2 class="text-xl font-bold text-white">Step 2: Registered Office Address Verification</h2>
          <p class="text-sm text-slate-400">Configuring physical location and headquarters parameters.</p>
        </div>
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Registered Physical Address</label>
            <input type="text" value="${address}" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-cyan-300 font-medium">
          </div>
          <div class="grid grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1">City / Hub</label>
              <input type="text" value="San Francisco" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1">State / Province</label>
              <input type="text" value="California" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1">Postal Code</label>
              <input type="text" value="94105" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
            </div>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">📍</div>
          <div>
            <h4 class="text-sm font-semibold text-blue-400">Address Geocoding Validated</h4>
            <p class="text-xs text-blue-300/80">Location records matched with global postal database.</p>
          </div>
        </div>
      </div>
    ` : ''}

    ${step === 3 ? `
      <div class="space-y-6">
        <div class="border-b border-slate-800 pb-4">
          <h2 class="text-xl font-bold text-white">Step 3: Organization & Tax Compliance</h2>
          <p class="text-sm text-slate-400">Registering legal entity name and Tax Identification Number.</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Legal Business Name</label>
            <input type="text" value="${name}" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-cyan-300 font-semibold">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Tax ID / EIN Number</label>
            <input type="text" value="${taxId}" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-cyan-300 font-mono">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Entity Structure</label>
            <input type="text" value="${entityType}" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Primary Email Contact</label>
            <input type="text" value="${email}" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
          </div>
        </div>
        <div class="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">🏛️</div>
          <div>
            <h4 class="text-sm font-semibold text-purple-400">IRS / Tax Registry Verification Passed</h4>
            <p class="text-xs text-purple-300/80">Entity TIN matches corporate database registry.</p>
          </div>
        </div>
      </div>
    ` : ''}

    ${step === 4 ? `
      <div class="space-y-6">
        <div class="border-b border-slate-800 pb-4">
          <h2 class="text-xl font-bold text-white">Step 4: Representative Identity Authentication</h2>
          <p class="text-sm text-slate-400">Authorized corporate officer identity check.</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Authorized Signer Name</label>
            <input type="text" value="${signerName}" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-cyan-300 font-semibold">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1">Corporate Designation</label>
            <input type="text" value="Director of Operations" readonly class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200">
          </div>
        </div>
        <div class="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">🆔</div>
          <div>
            <h4 class="text-sm font-semibold text-indigo-400">KYC Signer Clearance Approved</h4>
            <p class="text-xs text-indigo-300/80">Background & authority authorization confirmed for ${signerName}.</p>
          </div>
        </div>
      </div>
    ` : ''}

    ${step === 5 ? `
      <div class="space-y-6">
        <div class="border-b border-slate-800 pb-4">
          <h2 class="text-xl font-bold text-white">Step 5: Master Partner Agreement Execution</h2>
          <p class="text-sm text-slate-400">Signing legal partnership terms and conditions.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-2 max-h-32 overflow-y-auto font-mono">
          <p>MASTER PARTNERSHIP AGREEMENT (MPA-2026-V4)</p>
          <p>This agreement is entered between Portal Network Inc. and ${name}. Both parties agree to adhere to platform operational compliance, API rate terms, and confidential distribution rules.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-between">
          <div>
            <span class="text-xs text-slate-400 block">Digital Certificate Signature</span>
            <span class="text-sm font-semibold text-cyan-400 font-serif italic">Signed by: ${signerName}</span>
          </div>
          <span class="px-3 py-1 bg-emerald-950 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/40">
            ✓ Signed & Encrypted
          </span>
        </div>
      </div>
    ` : ''}

    ${step === 6 ? `
      <div class="space-y-6 text-center py-4">
        <div class="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold">
          ✓
        </div>
        <div>
          <h2 class="text-2xl font-extrabold text-white tracking-tight">Onboarding Completed Successfully!</h2>
          <p class="text-sm text-slate-400 mt-1">Partner <strong class="text-cyan-300">${name}</strong> is now registered and active.</p>
        </div>
        <div class="max-w-md mx-auto p-4 rounded-xl bg-slate-900 border border-slate-800 text-left text-xs space-y-2">
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Reference Number:</span>
            <span class="font-mono text-cyan-400">REF_${executionId.toUpperCase()}</span>
          </div>
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Account Status:</span>
            <span class="font-semibold text-emerald-400">ACTIVE PARTNER</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-400">Tax Identification:</span>
            <span class="font-mono text-slate-200">${taxId}</span>
          </div>
        </div>
      </div>
    ` : ''}

  </main>

  <!-- Footer -->
  <footer class="max-w-4xl w-full mx-auto text-center text-xs text-slate-500">
    Partner Portal Automated Onboarding System • Playwright Headless Browser Session Active
  </footer>

</body>
</html>
  `;

  res.send(html);
});

module.exports = router;
