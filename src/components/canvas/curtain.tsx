"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Fog } from "./fog";
import { Shapes } from "./shapes";

function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const h = size === "sm" ? "h-16" : "h-[180px]";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/marca/movingpay-logo.png`}
      alt="MovingPay"
      className={`${h} w-auto`}
    />
  );
}

type Theme = "deep" | "navy" | "paper" | "ink" | "blue" | "cream";

type Panel = {
  theme: Theme;
  fog: string;
  shape: string;
  node: ReactNode;
};

function PairGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-8 grid w-full gap-x-14 gap-y-5 sm:grid-cols-2">
      {items.map(([title, body]) => (
        <div key={title} className="border-t border-current/20 pt-3">
          <p className="text-[16px] leading-snug">{title}</p>
          <p className="mt-1.5 text-[15px] leading-relaxed opacity-80">{body}</p>
        </div>
      ))}
    </div>
  );
}

const screens: [string, string][] = [
  ["Dashboard", "Visão geral dos indicadores da operação."],
  ["Pull Requests", "Acompanhamento de PRs e revisões."],
  ["Agenda", "Organização das demandas e prioridades."],
  ["Devs", "Acompanhamento das demandas técnicas."],
  ["Clientes", "Monitoramento da saúde das subs."],
  ["Jira", "Gestão de demandas e entregas."],
  ["War Room", "Monitoramento de situações críticas."],
  ["Fluxo de demandas", "Acompanhamento da abertura até a entrega."],
];

const metrics: [string, string][] = [
  ["Saúde do cliente", "Chamados, último contato e criticidade."],
  ["Desenvolvimento", "Tempo de merge, PRs e revisões pendentes."],
  ["Demandas", "Prazo, responsável, criticidade e status."],
  ["Integrações", "Confiabilidade e atualização dos dados."],
  ["Usabilidade", "Clareza, navegação e facilidade de utilização."],
];

const panels: Panel[] = [
  {
    theme: "deep",
    fog: "227,221,188",
    shape: "cover",
    node: (
      <div className="max-w-[680px]">
        <Logo size="md" />
        <p className="mt-10 text-[14px] tracking-[0.18em] text-[#e3ddbc]/70 uppercase">
          Reunião de alinhamento — 07/12/2026
        </p>
        <h1 className="mt-4 text-[clamp(36px,5.4vw,64px)] leading-[1.08]">
          Painel Interno MovingPay
        </h1>
        <p className="mt-5 max-w-[520px] text-[20px] leading-relaxed text-[#e3ddbc]/80">
          Resumo do projeto
        </p>
      </div>
    ),
  },
  {
    theme: "paper",
    fog: "56,107,192",
    shape: "split",
    node: (
      <div className="max-w-[680px]">
        <p className="text-[14px] tracking-[0.16em] text-[#386bc0] uppercase">
          01 · Objetivo
        </p>
        <h2 className="mt-3 text-[clamp(32px,4vw,46px)] leading-[1.12]">
          Um único painel
        </h2>
        <p className="mt-6 text-[18px] leading-relaxed text-[#233651]/85">
          Centralizar informações operacionais, comerciais, de atendimento e
          desenvolvimento em um único painel, facilitando o acompanhamento dos
          clientes, a identificação de gargalos e a tomada de decisões.
        </p>
      </div>
    ),
  },
  {
    theme: "navy",
    fog: "242,245,250",
    shape: "band",
    node: (
      <div className="w-full max-w-[820px]">
        <p className="text-[14px] tracking-[0.16em] text-[#e3ddbc]/70 uppercase">
          02 · Principais requisitos
        </p>
        <h2 className="mt-3 text-[clamp(28px,3.6vw,42px)] leading-[1.12]">
          O que o painel precisa fazer
        </h2>
        <ol className="mt-8 space-y-3.5 text-[17px] leading-relaxed text-white/90">
          {[
            "Integração com GitHub e Jira.",
            "Monitoramento da saúde dos clientes.",
            "Acompanhamento de demandas, prazos e responsáveis.",
            "Identificação de problemas críticos e recorrentes.",
            "Cruzamento e atualização automatizada das informações.",
          ].map((item, i) => (
            <li key={item} className="flex gap-4">
              <span className="w-7 shrink-0 text-[13px] text-[#e3ddbc]/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    theme: "cream",
    fog: "35,54,81",
    shape: "ring",
    node: (
      <div className="w-full max-w-[960px]">
        <p className="text-[14px] tracking-[0.16em] text-[#386bc0] uppercase">
          03 · Telas previstas
        </p>
        <h2 className="mt-3 text-[clamp(28px,3.6vw,42px)] leading-[1.12]">
          Superfícies da operação
        </h2>
        <PairGrid items={screens} />
      </div>
    ),
  },
  {
    theme: "ink",
    fog: "108,150,218",
    shape: "slabs",
    node: (
      <div className="w-full max-w-[960px]">
        <p className="text-[14px] tracking-[0.16em] text-[#6c96da] uppercase">
          04 · Parâmetros de avaliação
        </p>
        <h2 className="mt-3 text-[clamp(28px,3.6vw,42px)] leading-[1.12]">
          Como medir cada requisito
        </h2>
        <PairGrid items={metrics} />
      </div>
    ),
  },
  {
    theme: "blue",
    fog: "227,221,188",
    shape: "cut",
    node: (
      <div className="max-w-[720px]">
        <p className="text-[14px] tracking-[0.16em] text-white/70 uppercase">
          05 · Pontos para alinhamento
        </p>
        <h2 className="mt-3 text-[clamp(32px,4vw,46px)] leading-[1.12]">
          O que precisa ser decidido
        </h2>
        <ol className="mt-8 space-y-3.5 text-[17px] leading-relaxed text-white/90">
          {[
            "Validar os requisitos e as telas propostas.",
            "Definir os indicadores e seus critérios de avaliação.",
            "Estabelecer as regras de criticidade.",
            "Validar os acessos às APIs.",
            "Definir prioridades e cronograma de implementação.",
          ].map((item, i) => (
            <li key={item} className="flex gap-4">
              <span className="w-7 shrink-0 text-[13px] text-[#e3ddbc]/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    theme: "deep",
    fog: "56,107,192",
    shape: "frame",
    node: (
      <div className="max-w-[680px]">
        <p className="text-[14px] tracking-[0.16em] text-[#e3ddbc]/70 uppercase">
          06 · Resultado esperado
        </p>
        <h2 className="mt-3 text-[clamp(32px,4vw,46px)] leading-[1.12]">
          Visão centralizada da operação
        </h2>
        <p className="mt-6 text-[18px] leading-relaxed text-[#e3ddbc]/85">
          Disponibilizar uma visão centralizada e estratégica da operação da
          MovingPay, permitindo identificar problemas antecipadamente, melhorar
          a priorização das demandas e apoiar as decisões internas.
        </p>
      </div>
    ),
  },
];

function sheetClass(i: number, current: number) {
  if (i === current) return "sheet is-on";
  if (i < current) return "sheet is-under";
  return "sheet is-wait";
}

export function Curtain() {
  const [index, setIndex] = useState(0);
  const lock = useRef(false);
  const touchX = useRef<number | null>(null);
  const last = panels.length - 1;

  const go = useCallback(
    (next: number) => {
      if (lock.current) return;
      const clamped = Math.min(last, Math.max(0, next));
      if (clamped === index) return;
      lock.current = true;
      setIndex(clamped);
      window.setTimeout(() => {
        lock.current = false;
      }, 920);
    },
    [index, last],
  );

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (Math.abs(event.deltaY) < 12 && Math.abs(event.deltaX) < 12) return;
      const forward = event.deltaY > 0 || event.deltaX > 0;
      go(index + (forward ? 1 : -1));
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") {
        event.preventDefault();
        go(index + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        go(index - 1);
      }
      if (event.key === "Home") go(0);
      if (event.key === "End") go(last);
    };
    const onTouchStart = (event: TouchEvent) => {
      touchX.current = event.touches[0]?.clientX ?? null;
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (touchX.current == null) return;
      const x = event.changedTouches[0]?.clientX ?? touchX.current;
      const dx = touchX.current - x;
      touchX.current = null;
      if (Math.abs(dx) < 40) return;
      go(index + (dx > 0 ? 1 : -1));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [go, index, last]);

  return (
    <div className="stage">
      {panels.map((panel, i) => (
        <section
          key={i}
          className={`${sheetClass(i, index)} theme-${panel.theme}`}
          aria-hidden={i !== index}
        >
          {Math.abs(i - index) <= 1 ? <Fog active={i === index} rgb={panel.fog} /> : null}
          <div className="pointer-events-none absolute inset-0">
            <Shapes kind={panel.shape} />
          </div>
          <div className="relative z-10 flex h-full items-center px-[clamp(1.5rem,6vw,5.5rem)] py-20">
            {panel.node}
          </div>
        </section>
      ))}

      <div className="grain z-10" />
      {index !== 0 ? (
        <div className="hud pointer-events-none absolute top-0 left-0 z-20 px-6 py-5">
          <Logo size="sm" />
        </div>
      ) : null}
      <div className="hud pointer-events-none absolute right-0 bottom-0 left-0 z-20 flex items-end justify-between px-6 py-5 text-[13px] text-[#e3ddbc]">
        <p className="rounded-full bg-black/25 px-3 py-1 backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
        </p>
        <div className="pointer-events-auto flex items-center gap-4 rounded-full bg-black/25 px-3 py-1 backdrop-blur-sm">
          <div className="flex gap-1.5">
            {panels.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Painel ${i + 1}`}
                onClick={() => go(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-[#e3ddbc]" : "w-1.5 bg-[#e3ddbc]/40"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full px-2 py-0.5"
          >
            PDF
          </button>
        </div>
      </div>
    </div>
  );
}
