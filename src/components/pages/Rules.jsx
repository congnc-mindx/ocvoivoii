// src/pages/Rules.jsx
import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, ChevronDown, Info } from "lucide-react";
import PageLayout from "../PageLayout";
import { tournamentRules } from "../../data/tournamentRules";

const orderedRules = [...tournamentRules].sort((a, b) => a.order - b.order);

const tabHints = {
  general: "Dành cho mọi người",
  "five-v-five": "Giải 5v5",
  "one-v-one": "Giải 1v1",
};

export default function Rules() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openSections, setOpenSections] = useState({});
  const tabRefs = useRef([]);

  const requestedTab = searchParams.get("tab");
  const activeIndex = Math.max(
    0,
    orderedRules.findIndex((rule) => rule.id === requestedTab),
  );
  const activeRule = orderedRules[activeIndex];

  function selectTab(id) {
    setOpenSections({});
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("tab", id);
    setSearchParams(nextParams, { replace: true, preventScrollReset: true });
  }

  function handleTabKeyDown(event, index) {
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % orderedRules.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + orderedRules.length) % orderedRules.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = orderedRules.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(orderedRules[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  function toggleSection(id, initiallyOpen) {
    setOpenSections((current) => ({
      ...current,
      [id]: !(current[id] ?? initiallyOpen),
    }));
  }

  return (
    <PageLayout
      eyebrow="Ốc Thượng Đài"
      title="Hiểu luật. Chơi đẹp. Lên sàn."
      description="Tìm hiểu nguyên tắc chung và thể thức của từng giải trước khi gửi đăng ký."
    >

      <div
        role="tablist"
        aria-label="Nhóm quy chế giải đấu"
        className="mb-8 grid gap-1 rounded-xl border border-white/10 p-1 md:grid-cols-3"
      >
        {orderedRules.map((rule, index) => (
          <button
            key={rule.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            id={`rules-tab-${rule.id}`}
            role="tab"
            type="button"
            aria-selected={activeRule.id === rule.id}
            aria-controls={`rules-panel-${rule.id}`}
            tabIndex={activeRule.id === rule.id ? 0 : -1}
            onClick={() => selectTab(rule.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={`rounded-lg px-4 py-3 text-left text-[0.9375rem] font-semibold transition md:text-center ${
              activeRule.id === rule.id
                ? "bg-white/[0.07] text-white shadow-[inset_0_-2px_0_var(--primary)]"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span className="mb-0.5 block text-xs font-normal text-slate-400">
              {tabHints[rule.id] ?? rule.label}
            </span>
            {rule.label}
          </button>
        ))}
      </div>

      {orderedRules.map((rule) => (
        <div
          key={rule.id}
          id={`rules-panel-${rule.id}`}
          role="tabpanel"
          aria-labelledby={`rules-tab-${rule.id}`}
          tabIndex={0}
          hidden={rule.id !== activeRule.id}
          className="rounded-2xl"
        >
          {rule.id === activeRule.id && (
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
              <div className="min-w-0">
                <div>
                  <h2 className="section-title">
                    {rule.title}
                  </h2>
                  <p className="mt-3 max-w-[62ch] leading-8 text-slate-300">
                    {rule.description}
                  </p>
                  <div className="notice mt-6 flex items-start gap-3">
                    <Info
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300"
                    />
                    <p>
                      {rule.notice}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {rule.sections.map((section, index) => {
                    const key = `${rule.id}-${section.id}`;
                    const initiallyOpen = index === 0;
                    const isOpen = openSections[key] ?? initiallyOpen;

                    return (
                      <section
                        key={key}
                        className="glass-panel overflow-hidden"
                      >
                        <h3>
                          <button
                            id={`heading-${key}`}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`content-${key}`}
                            onClick={() => toggleSection(key, initiallyOpen)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-white transition hover:bg-white/5 sm:px-6"
                          >
                            <span className="flex items-center gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 text-sm text-cyan-300 tabular-nums">
                                {index + 1}
                              </span>
                              {section.title}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-5 w-5 shrink-0 text-slate-400 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                            />
                          </button>
                        </h3>

                        <div
                          id={`content-${key}`}
                          role="region"
                          aria-labelledby={`heading-${key}`}
                          hidden={!isOpen}
                          className="border-t border-white/10 px-5 py-5 sm:px-6"
                        >
                          <ul className="space-y-4">
                            {section.items.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <Check
                                  aria-hidden="true"
                                  className="mt-1.5 h-4 w-4 shrink-0 text-cyan-300"
                                />
                                <span className="leading-7 text-slate-300">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </section>
                    );
                  })}
                </div>
              </div>

              <aside className="glass-panel p-6 lg:sticky lg:top-26">
                <h2 className="text-lg font-bold text-white">
                  Thông tin nhanh
                </h2>
                <dl className="mt-5 divide-y divide-white/10">
                  {rule.facts.map((fact) => (
                    <div key={fact.label} className="py-4 first:pt-0">
                      <dt className="text-xs text-slate-400">{fact.label}</dt>
                      <dd className="mt-2 text-sm font-semibold leading-6 text-slate-200">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link to="/register" className="btn-primary mt-6 w-full">
                  Đăng ký tham gia
                </Link>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  Ban tổ chức sẽ liên hệ để xác nhận suất và nội dung giải phù
                  hợp.
                </p>
              </aside>
            </div>
          )}
        </div>
      ))}
    </PageLayout>
  );
}
