// lib/twilio-provision.ts
import Twilio from "twilio";

const masterSid = process.env.TWILIO_ACCOUNT_SID!;
const masterToken = process.env.TWILIO_AUTH_TOKEN!;

export async function provisionTwilioForTenant(tenantId: string, baseUrl: string) {
  const client = Twilio(masterSid, masterToken);

  // Create tenant subaccount
  const sub = await client.api.accounts.create({ friendlyName: `sylor_tenant_${tenantId}` });
  const subClient = Twilio(sub.sid, sub.authToken!);

  // Purchase a phone number
  const available = await subClient.availablePhoneNumbers("US").local.list({ areaCode: 818, limit: 1 });
  const phone = available[0]?.phoneNumber;

  if (!phone) throw new Error("No phone numbers available");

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
