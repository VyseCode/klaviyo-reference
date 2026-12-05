import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = process.env.SMOKE_URL || "http://127.0.0.1:4037";
async function run() {
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
const errors: string[] = [];
page.on("pageerror", (error) => errors.push(error.message));
try {
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Campaigns/ }).click();
  await page.getByRole("button", { name: /The summer edit is here/ }).click();
  await page.getByLabel("Subject line").fill("Subject line smoke test");
  await page.getByLabel("Message content").fill("Safe demo copy — no real message is sent.");
  await page.getByRole("button", { name: "Save changes" }).click();
  await page.getByText("Changes saved", { exact: false }).waitFor();
  await page.getByText("Subject line smoke test", { exact: true }).waitFor();
  assert.equal(await page.getByText("Subject line smoke test", { exact: true }).count(), 1, "campaign edit should persist in the table");

  await page.getByRole("row").filter({ hasText: "A little something left behind" }).getByRole("button", { name: "Simulate send" }).click();
  await page.getByText("Demo send complete", { exact: false }).waitFor();
  await page.getByRole("button", { name: /Campaign calendar/ }).click();
  await page.getByRole("heading", { name: "Campaign calendar" }).waitFor();
  await page.getByRole("button", { name: /Segments/ }).click();
  await page.getByRole("heading", { name: "VIP customers" }).waitFor();
  await page.getByRole("button", { name: /Flows/ }).click();
  await page.getByRole("button", { name: /Welcome series/ }).click();
  await page.getByRole("heading", { name: "Welcome series" }).waitFor();
  await page.getByText("A warm welcome", { exact: true }).waitFor();
  await page.getByRole("heading", { name: "Recent flow activity" }).waitFor();
  await page.getByRole("button", { name: /Analytics/ }).click();
  await page.getByRole("heading", { name: "Recent simulations" }).waitFor();
  await page.getByText("Profiles reached", { exact: true }).waitFor();
  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Campaigns/ }).click();
  await page.getByText("Subject line smoke test", { exact: true }).waitFor();
  await page.getByRole("button", { name: /Analytics/ }).click();
  await page.getByText("Profiles reached", { exact: true }).waitFor();
  await page.getByRole("heading", { name: "Recent simulations" }).waitFor();
  await page.getByRole("button", { name: /Campaigns/ }).click();
  await page.getByRole("button", { name: /The summer edit is here/ }).click();
  await page.getByLabel("Subject line").fill("Your summer, made brighter");
  await page.getByLabel("Message content").fill("Hi {{ first_name }},\n\nMeet the pieces you’ll wear on repeat. Shop the Summer Edit and enjoy 15% off your first order.");
  await page.getByRole("button", { name: "Save changes" }).click();
  await page.getByText("Changes saved", { exact: false }).waitFor();
  assert.equal(errors.length, 0, "browser should have no uncaught page errors: " + errors.join("; "));
  console.log("Browser smoke passed: campaign edit, simulated send, segments, flow steps/activity, analytics, reload.");
} finally {
  await browser.close();
}
}
void run();
