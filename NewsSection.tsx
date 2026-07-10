"use client";

import { useState } from "react";

type NewsItem = { icon: string; tag: string; title: string; meta: string };
type NewsData = {
  feature: { tag: string; title: string; meta: string };
  side: NewsItem[];
};

export default function NewsSection({
  iran,
  nba,
}: {
  iran: NewsData;
  nba: NewsData;
}) {
  const [tab, setTab] = useState<"iran" | "nba">("iran");
  const data = tab === "iran" ? iran : nba;

  return (
    <>
      <div className="tabs">
        <button
          className={`tab-btn ${tab === "iran" ? "active" : ""}`}
          onClick={() => setTab("iran")}
        >
          ایران
        </button>
        <button
          className={`tab-btn ${tab === "nba" ? "active" : ""}`}
          onClick={() => setTab("nba")}
        >
          NBA و جهان
        </button>
      </div>

      <div className="news-layout">
        <div className="news-feature">
          <div>
            <span className="feature-tag">{data.feature.tag}</span>
            <div className="feature-title">{data.feature.title}</div>
            <div className="feature-meta">{data.feature.meta}</div>
          </div>
        </div>

        <div className="news-side">
          {data.side.map((item, i) => (
            <div className="news-mini" key={i}>
              <div className="mini-thumb">{item.icon}</div>
              <div className="mini-body">
                <span className="mini-tag">{item.tag}</span>
                <span className="mini-title">{item.title}</span>
                <span className="mini-meta">{item.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
