import { connectDb } from "../lib/db";
import { campaigns, flows, profiles, segments, templates } from "../lib/fixtures";
import Campaign from "../models/Campaign";
import Flow from "../models/Flow";
import Profile from "../models/Profile";
import Segment from "../models/Segment";
import Template from "../models/Template";

async function seed() {
  await connectDb();
  const groups = [[Campaign, campaigns], [Segment, segments], [Flow, flows], [Template, templates], [Profile, profiles]] as const;
  for (const [model, docs] of groups) {
    if (!docs.length) continue;
    await model.bulkWrite(docs.map((doc) => ({ updateOne: { filter: { key: doc.key }, update: { $setOnInsert: doc }, upsert: true } })));
    console.log(model.collection.collectionName + ": " + await model.countDocuments());
  }
  await (await import("mongoose")).default.disconnect();
}
seed().catch(async (error) => { console.error(error); await (await import("mongoose")).default.disconnect(); process.exitCode = 1; });
