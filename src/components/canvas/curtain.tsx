"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Fog } from "./fog";
import { Shapes } from "./shapes";

function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const h = size === "sm" ? "h-9" : "h-[72px]";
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

const panels: Panel[] = [
  {
    theme: "deep",
    fog: "227,221,188",
    shape: "cover",
    node: (
      <div className="max-w-[640px]">
        <div className="inline-flex rounded-2xl bg-white px-4 py-3">
          <Logo size="md" />
        </div>
        <h1 className="mt-8 text-[clamp(36px,5.4vw,64px)] leading-[1.08]">
          Planejamento do painel interno
        </h1>
        <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#e3ddbc]/80">
          Juntar TPV, Chatwoot, GitHub e Jira numa tela. Só o que a empresa já
          usa.
        </p>
      </div>
    ),
  },
  {
    theme: "paper",
    fog: "56,107,192",
    shape: "split",
    node: (
      <div className="max-w-[640px]">
        <h2 className="text-[clamp(32px,4vw,46px)] leading-[1.12]">Hoje</h2>
        <div className="mt-6 space-y-3 text-[18px] leading-relaxed text-[#233651]/85">
          <p>WhatsApp no Chatwoot.</p>
          <p>Volume no TPV.</p>
          <p>Demanda no Jira.</p>
          <p>Código no GitHub.</p>
          <p>Os dados não aparecem juntos.</p>
        </div>
      </div>
    ),
  },
  {
    theme: "navy",
    fog: "242,245,250",
    shape: "band",
    node: (
      <div className="grid w-full max-w-[900px] gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(28px,3.6vw,40px)] leading-[1.12]">O que é</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/85">
            Painel interno. Lê as APIs do Chatwoot, GitHub, Jira e da fonte de
            TPV. Poucas métricas. Cada uma com um responsável.
          </p>
        </div>
        <div>
          <h2 className="text-[clamp(28px,3.6vw,40px)] leading-[1.12]">
            O que não é
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/85">
            Não substitui Chatwoot, Jira ou GitHub. Não é ERP. Sem IA neste
            trimestre.
          </p>
        </div>
      </div>
    ),
  },
  {
    theme: "cream",
    fog: "35,54,81",
    shape: "ring",
    node: (
      <div className="max-w-[640px]">
        <h2 className="text-[clamp(32px,4vw,46px)] leading-[1.12]">
          Saúde do cliente
        </h2>
        <p className="mt-5 text-[18px] leading-relaxed text-[#233651]/85">
          TPV dos últimos 30 dias, tickets parados e último contato. Semáforo
          com regra combinada: ok, atenção ou risco.
        </p>
        <p className="mt-5 text-[16px] text-[#2a4a82]">
          Fontes: Chatwoot, TPV e cadastro.
        </p>
      </div>
    ),
  },
  {
    theme: "ink",
    fog: "108,150,218",
    shape: "slabs",
    node: (
      <div className="max-w-[640px]">
        <h2 className="text-[clamp(32px,4vw,46px)] leading-[1.12]">TPV</h2>
        <p className="mt-5 text-[18px] leading-relaxed text-[#e3ddbc]/80">
          Volume do período, comparação com o período anterior e lista de
          clientes que caíram. Usa a fonte que já existe. Limiar de alerta a
          combinar, por exemplo queda de 20% em 30 dias.
        </p>
      </div>
    ),
  },
  {
    theme: "blue",
    fog: "227,221,188",
    shape: "cut",
    node: (
      <div className="max-w-[640px]">
        <h2 className="text-[clamp(32px,4vw,46px)] leading-[1.12]">Chatwoot</h2>
        <p className="mt-5 text-[18px] leading-relaxed text-white/85">
          Fila, tempo da primeira resposta e tags. Entra na saúde do cliente.
          Tags no começo são manuais.
        </p>
      </div>
    ),
  },
  {
    theme: "paper",
    fog: "42,74,130",
    shape: "bars",
    node: (
      <div className="grid w-full max-w-[900px] gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(28px,3.6vw,40px)]">GitHub</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#233651]/85">
            PRs abertos, tempo até o merge e PRs sem review.
          </p>
        </div>
        <div>
          <h2 className="text-[clamp(28px,3.6vw,40px)]">Jira</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#233651]/85">
            Itens concluídos, itens parados, bugs e melhorias.
          </p>
        </div>
      </div>
    ),
  },
  {
    theme: "deep",
    fog: "56,107,192",
    shape: "frame",
    node: (
      <div className="max-w-[640px]">
        <h2 className="text-[clamp(32px,4vw,46px)] leading-[1.12]">
          Cruzamento
        </h2>
        <p className="mt-5 text-[18px] leading-relaxed text-[#e3ddbc]/85">
          Exemplo: cliente com TPV em queda, tickets abertos e bugs no Jira.
          Aí se olha essa conta na semana.
        </p>
      </div>
    ),
  },
  {
    theme: "cream",
    fog: "56,107,192",
    shape: "band",
    node: (
      <div className="w-full max-w-[900px]">
        <h2 className="text-[clamp(32px,4vw,44px)]">Ordem</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Duas semanas", "Acessos, lista de métricas e uma tela no ar."],
            ["Mês 1", "Chatwoot e saúde do cliente."],
            ["Mês 2", "TPV, junto com os tickets."],
            ["Mês 3", "GitHub e Jira."],
          ].map(([t, d]) => (
            <div key={t}>
              <p className="text-[14px] text-[#386bc0]">{t}</p>
              <p className="mt-2 text-[16px] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    theme: "navy",
    fog: "227,221,188",
    shape: "slabs",
    node: (
      <div className="max-w-[640px]">
        <h2 className="text-[clamp(32px,4vw,44px)] leading-[1.12]">
          Primeiros 30 dias
        </h2>
        <ol className="mt-8 space-y-3 text-[17px] leading-relaxed text-white/85">
          <li>Pedir acesso de leitura nas quatro fontes.</li>
          <li>Definir as métricas.</li>
          <li>Colocar o Chatwoot no painel.</li>
          <li>Reunião de 20 minutos por semana, com um responsável.</li>
        </ol>
        <p className="mt-8 text-[16px] text-[#e3ddbc]/75">
          Previsão só depois, com histórico. Queda de TPV ou aumento de
          tickets. Sem prever feature ou bug.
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
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <Logo size="sm" />
          </div>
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
