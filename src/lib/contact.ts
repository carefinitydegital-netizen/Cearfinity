export const BUSINESS_EMAIL = 'carefinitydegital@gmail.com';

export const CALL_EMAIL_BODY = [
  'Hello Carefinity Digital,',
  '',
  'I would like to book a free 10-minute introductory call to discuss how you can help our care service win more enquiries online.',
  '',
  'Organisation name:',
  'Location in Scotland:',
  'A couple of suitable times this week:',
  '',
  'Kind regards,',
].join('\n');

export const GENERAL_EMAIL_BODY = [
  'Hello Carefinity Digital,',
  '',
  'I have a quick question about your digital solutions for care providers.',
  '',
  'Kind regards,',
].join('\n');

export const START_EMAIL_BODY = [
  'Hello Carefinity Digital,',
  '',
  'We are interested in getting our new digital presence launched within five working days and would like to arrange a quick introductory call.',
  '',
  'Organisation name:',
  'Preferred day/time to speak:',
  '',
  'Kind regards,',
].join('\n');

function buildMailtoHref(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${BUSINESS_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
}

export const MAILTO_BOOK_CALL = buildMailtoHref(
  'Booking a 10-Minute Call',
  CALL_EMAIL_BODY
);

export const MAILTO_GET_STARTED = buildMailtoHref(
  'Getting Started — 5-Day Launch',
  START_EMAIL_BODY
);

export const MAILTO_CONTACT = buildMailtoHref(
  'Enquiry — Carefinity Digital',
  GENERAL_EMAIL_BODY
);
