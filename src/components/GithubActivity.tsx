import React from "react";
import { getGitHubContributions } from "@/lib/github";
import { GithubActivityClient } from "./GithubActivityClient";

export async function GithubActivity() {
  const data = await getGitHubContributions("JurisDataNerd");

  return (
    <section
      id="activity"
      className="relative py-20 md:py-28 overflow-hidden border-b border-line"
      aria-label="GitHub"
    >
      <div className="container mb-8 md:mb-10">
        {/* Simple Section Badge */}
        <div className="border-b border-line pb-4 md:pb-5">
          <span className="text-[0.7rem] uppercase tracking-[0.22em] text-fg-subtle font-mono">
            [ GITHUB ]
          </span>
        </div>

        {/* Section Heading: Direct & Clean */}
        <div className="mt-8 md:mt-10">
          <h2 className="font-body text-[clamp(2.5rem,6vw+1rem,5.5rem)] font-bold uppercase leading-[1.1] tracking-tight text-fg">
            GITHUB
          </h2>
        </div>
      </div>

      {/* Main Interactive Bento Card */}
      <div className="container">
        <GithubActivityClient data={data} />
      </div>
    </section>
  );
}
