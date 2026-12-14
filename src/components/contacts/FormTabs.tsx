"use client";

import { useState } from "react";
import { LeadForm } from "@/components/forms/LeadForm";

/** Дві форми на контактах: консультація або запис на замір. */
export function FormTabs() {
  const [tab, setTab] = useState<"consult" | "measure">("measure");
  return (
    <div className="ftabs">
      <div className="ftabs__head" role="tablist" aria-label="Тип заявки">
        <button type="button" role="tab" id="ft-measure" aria-selected={tab === "measure"} aria-controls="fp-measure" className="tab" onClick={() => setTab("measure")}>
          Запис на замір
        </button>
        <button type="button" role="tab" id="ft-consult" aria-selected={tab === "consult"} aria-controls="fp-consult" className="tab" onClick={() => setTab("consult")}>
          Консультація
        </button>
      </div>
      <div role="tabpanel" id={`fp-${tab}`} aria-labelledby={`ft-${tab}`} key={tab} className="ftabs__panel">
        <LeadForm variant={tab} />
      </div>
    </div>
  );
}
