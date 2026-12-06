"use server";

import { campaign } from "@architect-lab/cms-admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function generate(form: FormData) {
  const brief = form.get("brief");
  if (typeof brief !== "string" || !brief.trim() || brief.length > 400) {
    redirect("/studio?notice=invalid-brief");
  }
  try {
    campaign.generate(brief);
  } catch {
    redirect("/studio?notice=invalid-brief");
  }
  redirect("/studio");
}

export async function approve(form: FormData) {
  try {
    campaign.approve(Number(form.get("revision")));
  } catch {
    redirect("/studio?notice=approval-failed");
  }
  redirect("/studio");
}

export async function publish(form: FormData) {
  try {
    campaign.publish(Number(form.get("revision")));
  } catch {
    redirect("/studio?notice=publish-failed");
  }
  revalidatePath("/");
  campaign.record("Requested Next.js homepage revalidation.");
  redirect("/");
}
