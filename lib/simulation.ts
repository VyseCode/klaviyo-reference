import Campaign from "@/models/Campaign";
import RunSummary from "@/models/RunSummary";
import Segment from "@/models/Segment";
import { connectDb } from "@/lib/db";
import { deterministicMetrics } from "@/lib/metrics";
export async function simulateCampaign(campaignKey: string) {
  await connectDb();
  const campaign = await Campaign.findOne({ key: campaignKey });
  if (!campaign) throw new Error("Campaign not found");
  const segment = await Segment.findOne({ key: campaign.audienceKey });
  const metrics = deterministicMetrics(campaignKey, segment?.profileCount ?? 0);
  const runAt = new Date();
  campaign.status = "Sent";
  campaign.sentAt = runAt.toISOString();
  campaign.stats = metrics;
  await campaign.save();
  await RunSummary.create({ campaignKey, campaignName: campaign.name, channel: campaign.channel, runAt, metrics });
  return { campaign, metrics, demoOnly: true };
}
