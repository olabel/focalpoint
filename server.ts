import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';

const ROOT_DIR = import.meta.dirname;
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Private server-side forwarding destination (never returned in API responses or bundled to client)
const PRIVATE_FORWARD_EMAIL =
  process.env.INQUIRY_RECIPIENT_EMAIL || 'kamalbello1@gmail.com';

const SUBMISSIONS_DIR = path.resolve(ROOT_DIR, '.submissions');
const SUBMISSIONS_LOG = path.join(SUBMISSIONS_DIR, 'inquiries.ndjson');

const KNOWN_ROUTES = new Set([
  'projects',
  'capabilities',
  'insights',
  'firm',
  'careers',
  'contact',
  'ethics',
  'privacy',
]);

// Lightweight per-IP rate limiter (15 requests per 15 minutes)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (existing.count >= 15) return false;
  existing.count += 1;
  return true;
}

function sanitizeLine(input: unknown, maxLen: number): string {
  return String(input ?? '')
    .replace(/[\r\n\0]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(input: unknown, maxLen: number): string {
  return String(input ?? '')
    .replace(/\0/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

interface DispatchResult {
  deliveredVia: 'resend' | 'webhook' | 'server-queue';
}

async function dispatchBackendEmail(
  subject: string,
  textBody: string,
  replyTo: string
): Promise<DispatchResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress =
    process.env.EMAIL_FROM?.trim() ||
    'Focal Point Web Desk <enquiries@focalpointprojectsltd.com>';

  if (resendKey) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [PRIVATE_FORWARD_EMAIL],
          reply_to: replyTo,
          subject,
          text: textBody,
        }),
      });
      if (resp.ok) {
        return { deliveredVia: 'resend' };
      }
      console.warn('[Inquiry Relay] Resend returned status:', resp.status);
    } catch (err) {
      console.warn('[Inquiry Relay] Resend dispatch error:', err);
    }
  }

  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: PRIVATE_FORWARD_EMAIL,
          replyTo,
          subject,
          text: textBody,
          timestamp: new Date().toISOString(),
        }),
      });
      if (resp.ok) {
        return { deliveredVia: 'webhook' };
      }
      console.warn('[Inquiry Relay] Webhook returned status:', resp.status);
    } catch (err) {
      console.warn('[Inquiry Relay] Webhook dispatch error:', err);
    }
  }

  return { deliveredVia: 'server-queue' };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'focal-point-projects' });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const kind =
      body.kind === 'career-application' ? 'career-application' : 'project-inquiry';

    const referenceId = `FP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const timestamp = new Date().toISOString();

    let subject = '';
    let textBody = '';
    let replyTo = '';

    if (kind === 'career-application') {
      const roleTitle = sanitizeLine(body.roleTitle, 140);
      const fullName = sanitizeLine(body.fullName, 120);
      const email = sanitizeLine(body.email, 160);
      const phone = sanitizeLine(body.phone, 40);
      const credential = sanitizeLine(body.credential, 120) || 'Not specified';
      const coverNote = sanitizeMultiline(body.coverNote, 3000);

      if (!roleTitle || !fullName || !isValidEmail(email) || phone.replace(/\D/g, '').length < 7 || coverNote.length < 20) {
        res.status(400).json({
          ok: false,
          error: 'Please complete all required application fields with valid contact details.',
        });
        return;
      }

      replyTo = email;
      subject = `[Focal Point Careers ${referenceId}] ${roleTitle} — ${fullName}`;
      textBody = [
        `FOCAL POINT PROJECTS LIMITED — APPLICATION ${referenceId}`,
        `Submitted: ${timestamp}`,
        `Role / Track: ${roleTitle}`,
        `Applicant Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `COREN / NSE / Academic Status: ${credential}`,
        '',
        'Summary & Experience:',
        coverNote,
      ].join('\n');
    } else {
      const name = sanitizeLine(body.name, 120);
      const organization =
        sanitizeLine(body.organization, 140) || 'Individual / Unspecified';
      const email = sanitizeLine(body.email, 160);
      const discipline = sanitizeLine(body.discipline, 140);
      const brief = sanitizeMultiline(body.brief, 4000);

      if (!name || !isValidEmail(email) || !discipline || brief.length < 15) {
        res.status(400).json({
          ok: false,
          error: 'Please provide your name, a valid email address, discipline, and project brief.',
        });
        return;
      }

      replyTo = email;
      subject = `[Focal Point Inquiry ${referenceId}] ${discipline} — ${name} (${organization})`;
      textBody = [
        `FOCAL POINT PROJECTS LIMITED — PROJECT INQUIRY ${referenceId}`,
        `Submitted: ${timestamp}`,
        `Full Name: ${name}`,
        `Organization: ${organization}`,
        `Work Email: ${email}`,
        `Primary Discipline: ${discipline}`,
        '',
        'Project Scope & Timeline:',
        brief,
      ].join('\n');
    }

    const dispatch = await dispatchBackendEmail(subject, textBody, replyTo);

    try {
      fs.mkdirSync(SUBMISSIONS_DIR, { recursive: true });
      fs.appendFileSync(
        SUBMISSIONS_LOG,
        JSON.stringify({
          referenceId,
          kind,
          subject,
          replyTo,
          routedTo: PRIVATE_FORWARD_EMAIL,
          deliveredVia: dispatch.deliveredVia,
          timestamp,
          body: textBody,
        }) + '\n',
        'utf8'
      );
    } catch (logErr) {
      console.warn('[Inquiry Relay] Local log skipped:', logErr);
    }

    console.info(
      `[Inquiry Relay] ${referenceId} (${kind}) processed via ${dispatch.deliveredVia} for ${PRIVATE_FORWARD_EMAIL}`
    );

    // Return clean acknowledgment without exposing the internal routing email
    res.status(201).json({
      ok: true,
      referenceId,
      deliveredVia: dispatch.deliveredVia,
      submittedAt: timestamp,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir, { extensions: ['html'] }));

    app.get('*', (req: Request, res: Response) => {
      const cleanSeg = req.path.replace(/^\/+|\/+$/g, '').toLowerCase();
      if (!cleanSeg) {
        res.sendFile(path.join(distDir, 'index.html'));
        return;
      }
      if (KNOWN_ROUTES.has(cleanSeg)) {
        const routeFile = path.join(distDir, cleanSeg, 'index.html');
        if (fs.existsSync(routeFile)) {
          res.sendFile(routeFile);
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
        return;
      }
      const notFoundFile = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundFile)) {
        res.status(404).sendFile(notFoundFile);
        return;
      }
      res.status(404).sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.info(`Focal Point server listening on http://localhost:${PORT}`);
  });
}

void createServer();
