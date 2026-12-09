export const INQUIRY_RECIPIENT_EMAIL = 'kamalbello1@gmail.com';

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

export function buildProjectInquiryEmail(payload: ProjectInquiryPayload): PreparedInquiryEmail {
  const orgLabel = payload.organization.trim() || 'Individual / Unspecified Organization';
  const subject = `[Focal Point Inquiry] ${payload.discipline} — ${payload.name.trim()} (${orgLabel})`;

  const lines = [
    'FOCAL POINT PROJECTS LIMITED — PROJECT & TENDER INQUIRY',
    '====================================================',
    `Submitted To: ${INQUIRY_RECIPIENT_EMAIL}`,
    `Full Name: ${payload.name.trim()}`,
    `Organization: ${orgLabel}`,
    `Work Email: ${payload.email.trim()}`,
    `Primary Discipline: ${payload.discipline}`,
    '',
    'Project Scope & Timeline:',
    payload.brief.trim(),
    '',
    '---',
    'Sent via Focal Point Projects Limited Digital Inquiry Desk (11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos)',
  ];

  const plainText = lines.join('\n');
  const mailtoHref = `mailto:${INQUIRY_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(plainText)}`;

  return {
    recipient: INQUIRY_RECIPIENT_EMAIL,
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
    `Submitted To: ${INQUIRY_RECIPIENT_EMAIL}`,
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
    'Sent via Focal Point Projects Limited Recruitment & SIWES Portal',
  ];

  const plainText = lines.join('\n');
  const mailtoHref = `mailto:${INQUIRY_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(plainText)}`;

  return {
    recipient: INQUIRY_RECIPIENT_EMAIL,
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

  return `mailto:${INQUIRY_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function dispatchMailtoLink(mailtoHref: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = mailtoHref;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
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
