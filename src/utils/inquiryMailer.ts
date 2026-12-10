export const PUBLIC_CONTACT_EMAIL = 'enquiries@focalpointprojectsltd.com';

export interface ProjectInquiryPayload {
  name: string;
  organization: string;
  email: string;
  discipline: string;
  brief: string;
}

export interface CareerApplicationPayload {
  roleTitle: string;
  fullName: string;
  email: string;
  phone: string;
  credential: string;
  coverNote: string;
}

export interface PreparedInquiryEmail {
  recipient: string;
  subject: string;
  plainText: string;
  mailtoHref: string;
}

export interface BackendSubmissionResult {
  ok: boolean;
  referenceId?: string;
  deliveredVia?: string;
  error?: string;
}

export async function submitProjectInquiry(
  payload: ProjectInquiryPayload
): Promise<BackendSubmissionResult> {
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'project-inquiry',
        ...payload,
      }),
    });
    const data = (await response.json().catch(() => ({}))) as BackendSubmissionResult;
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || 'Unable to submit right now. You may email or copy your brief below.',
      };
    }
    return data;
  } catch {
    return {
      ok: false,
      error: 'Network connection interrupted. Use Copy Brief or Email Client fallback below.',
    };
  }
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<BackendSubmissionResult> {
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'career-application',
        ...payload,
      }),
    });
    const data = (await response.json().catch(() => ({}))) as BackendSubmissionResult;
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || 'Unable to submit right now. You may email or copy your application below.',
      };
    }
    return data;
  } catch {
    return {
      ok: false,
      error: 'Network connection interrupted. Use Copy Application or Email Client fallback below.',
    };
  }
}

export function buildProjectInquiryEmail(payload: ProjectInquiryPayload): PreparedInquiryEmail {
  const orgLabel = payload.organization.trim() || 'Individual / Unspecified Organization';
  const subject = `[Focal Point Inquiry] ${payload.discipline} — ${payload.name.trim()} (${orgLabel})`;

  const lines = [
    'FOCAL POINT PROJECTS LIMITED — PROJECT & TENDER INQUIRY',
    '====================================================',
    `Desk: ${PUBLIC_CONTACT_EMAIL}`,
    `Full Name: ${payload.name.trim()}`,
    `Organization: ${orgLabel}`,
    `Work Email: ${payload.email.trim()}`,
    `Primary Discipline: ${payload.discipline}`,
    '',
    'Project Scope & Timeline:',
    payload.brief.trim(),
    '',
    '---',
    'Focal Point Projects Limited (11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos)',
  ];

  const plainText = lines.join('\n');
  const mailtoHref = `mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(plainText)}`;

  return {
    recipient: PUBLIC_CONTACT_EMAIL,
    subject,
    plainText,
    mailtoHref,
  };
}

export function buildCareerApplicationEmail(
  payload: CareerApplicationPayload
): PreparedInquiryEmail {
  const credentialLabel = payload.credential.trim() || 'Not specified';
  const subject = `[Focal Point Careers] ${payload.roleTitle} — ${payload.fullName.trim()}`;

  const lines = [
    'FOCAL POINT PROJECTS LIMITED — ENGINEERING & INTERNSHIP APPLICATION',
    '===================================================================',
    `Desk: ${PUBLIC_CONTACT_EMAIL}`,
    `Target Role / Track: ${payload.roleTitle}`,
    `Applicant Name: ${payload.fullName.trim()}`,
    `Email Address: ${payload.email.trim()}`,
    `Telephone: ${payload.phone.trim()}`,
    `COREN / NSE / Academic Status: ${credentialLabel}`,
    '',
    'Site Experience, Technical Tools & Motivation:',
    payload.coverNote.trim(),
    '',
    '---',
    'Focal Point Projects Limited Recruitment & SIWES Portal',
  ];

  const plainText = lines.join('\n');
  const mailtoHref = `mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(plainText)}`;

  return {
    recipient: PUBLIC_CONTACT_EMAIL,
    subject,
    plainText,
    mailtoHref,
  };
}

export function buildTopicInquiryMailto(topicTitle: string): string {
  const subject = `[Focal Point Technical Brief] ${topicTitle}`;
  const body = [
    `Hello Focal Point Engineering Practice,`,
    '',
    `I would like to discuss the technical scope referenced in: "${topicTitle}".`,
    '',
    'Name:',
    'Organization:',
    'Project Location & Schedule:',
  ].join('\n');

  return `mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
