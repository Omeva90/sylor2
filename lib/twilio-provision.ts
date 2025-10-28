// lib/twilio-provision.ts
import Twilio from "twilio";
const masterSid = process.env.TWILIO_ACCOUNT_SID!;
const masterToken = process.env.TWILIO_AUTH_TOKEN!;

export async function provisionTwilioForTenant(tenantId: string, baseUrl: string) {
  const client = Twilio(masterSid, masterToken);
  const sub = await client.api.accounts.create({ friendlyName: `sylor_tenant_${tenantId}` });
  const subClient = Twilio(sub.sid, sub.authToken!);

  const avail = await subClient.availablePhoneNumbers("US").local.list({ areaCode: 818, limit: 1 });
  const phone = avail[0]?.phoneNumber ??
    (await subClient.availablePhoneNumbers("US").local.list({ limit: 1 }))[0].phoneNumber;

  const purchased = await subClient.incomingPhoneNumbers.create({
    phoneNumber: phone,
    smsUrl: `${baseUrl}/api/twilio/inbound`,
    voiceUrl: `${baseUrl}/api/twilio/voice`,
  });

  return {
    subaccountSid: sub.sid,
    subAuthToken: sub.authToken!,
    phoneNumber: purchased.phoneNumber,
    incomingNumberSid: purchased.sid,
  };
}
