"use client";

import { useRef, useState } from "react";
import type { Banner } from "@architect-lab/shared-types";
import { BannerHero } from "./commercial";
import { imagery } from "../content/imagery";

const audiences = ["GENERAL", "HOME_COOK", "BUSINESS"] as const;
type Audience = typeof audiences[number];
const audienceImages = { GENERAL: imagery.hero, HOME_COOK: imagery.seeds, BUSINESS: imagery.lab };

export function AudienceBanner({ banner }: { banner: Banner }) {
  const [content, setContent] = useState(banner);
  const [audience, setAudience] = useState<Audience>("GENERAL");
  const [status, setStatus] = useState("");
  const latest = useRef(0);

  async function loadVariant(selected: Audience) {
    const sequence = ++latest.current;
    setAudience(selected);
    setStatus("Loading banner variant…");
    try {
      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `{ banner(audience: ${selected}) { heading body cta { label href } seoTitle seoDescription } }`,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.errors || !result.data?.banner) throw new Error("Delivery failed");
      if (sequence === latest.current) {
        setContent(result.data.banner);
        setStatus("");
      }
    } catch {
      if (sequence === latest.current) {
        setContent(banner);
        setAudience("GENERAL");
        setStatus("Unable to load a personalized banner. Showing the general version.");
      }
    }
  }

  return (
    <>
      <BannerHero banner={content} image={audienceImages[audience]} />
      <div className="container audience-controls">
        <label htmlFor="audience">Demo visitor profile</label>
        <select id="audience" value={audience} onChange={(event) => {
          const choice = audiences.find((value) => value === event.target.value);
          if (choice) void loadVariant(choice);
        }}>
          <option value="GENERAL">General visitor</option>
          <option value="HOME_COOK">Home cook</option>
          <option value="BUSINESS">Business buyer</option>
        </select>
        <span role="status">{status}</span>
      </div>
    </>
  );
}
