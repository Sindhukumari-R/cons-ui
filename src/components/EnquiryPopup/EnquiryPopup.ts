export interface PopupFormState {
  name: string;
  phone: string;
  email: string;
  location: string;
}

export const POPUP_DELAY_MS = 10_000; // Shows after 10 seconds on the site
export const POPUP_IMAGE_SRC = `${import.meta.env.BASE_URL}images/project-residence.png`;

export function validatePopupForm(form: PopupFormState): string | null {
  if (form.name.trim().length < 2) {
    return 'Please enter your name.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    return 'Please enter a valid 10-digit phone number.';
  }
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (form.location.trim().length < 2) {
    return 'Please enter your location.';
  }
  return null;
}

export function buildPopupWhatsAppHref(form: PopupFormState): string {
  const lines = [
    'Hello TamilaNex Constructions,',
    'I would like a Free Consultation:',
    `Name: ${form.name || 'Not provided'}`,
    `Phone: ${form.phone || 'Not provided'}`,
    form.email ? `Email: ${form.email}` : '',
    `Location: ${form.location || 'Not provided'}`,
  ].filter(Boolean);

  return `https://wa.me/914567220450?text=${encodeURIComponent(lines.join('\n'))}`;
}
