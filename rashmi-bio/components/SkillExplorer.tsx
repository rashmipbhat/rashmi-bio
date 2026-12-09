"use client";
import { useState } from "react";
import { skills } from "@/data/profile";

export default function SkillExplorer() {
  const [active, setActive] = useState(0);
  const skill = skills[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setActive((active + 1) % skills.length);
    if (e.key === "ArrowLeft") setActive((active - 1 + skills.length) % skills.length);
  };

  return (
    <div className="explorer">
      <div role="tablist" aria-label="Skills" className="chips" onKeyDown={onKey}>
        {skills.map((s, i) => (
          <button
            key={s.name}
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="chip"
            onClick={() => setActive(i)}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="panel" key={skill.name}>
        <h3>{skill.name}</h3>
        <p>{skill.blurb}</p>
        <ul>{skill.uses.map((u) => <li key={u}>{u}</li>)}</ul>
      </div>
    </div>
  );
}
