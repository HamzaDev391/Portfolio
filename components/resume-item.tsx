"use client";

import { useEffect, useState } from "react";

export function ResumeItem({ title, file }: { title: string; file: string }) {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    let active = true;
    fetch(file, { method: "HEAD" }).then((response) => { if (active) setAvailable(response.ok); }).catch(() => { if (active) setAvailable(false); });
    return () => { active = false; };
  }, [file]);
  return <div className="resume-item"><div className="resume-icon">PDF</div><div><h3>{title}</h3><p>{available === null ? "Checking availability…" : available ? "PDF available · opens in a new tab" : "PDF not available yet"}</p></div>{available ? <a href={file} target="_blank" rel="noreferrer" aria-label={`Preview ${title}`}>Preview ↗</a> : <span className="resume-unavailable">Unavailable</span>}{available && <a href={file} download>Download ↓</a>}</div>;
}
