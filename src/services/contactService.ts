export type ContactPayload = {
  fullName: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  needType: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
};

export async function submitContactRequest(payload: ContactPayload) {
  console.info('Contact payload ready for integration:', payload);
  return Promise.resolve({ ok: true, payload });
}
