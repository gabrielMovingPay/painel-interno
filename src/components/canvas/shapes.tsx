export function Shapes({ kind }: { kind: string }) {
  switch (kind) {
    case "cover":
      return (
        <>
          <span className="absolute top-[-12%] right-[-8%] h-[78%] w-[38%] bg-black/20" />
          <span className="absolute right-[18%] bottom-[12%] h-[2px] w-[42%] bg-[#e3ddbc]/50" />
          <span className="absolute bottom-[-20%] left-[-10%] h-[48%] w-[48%] rounded-full border border-[#e3ddbc]/20" />
        </>
      );
    case "split":
      return (
        <>
          <span className="absolute top-[8%] right-[8%] h-[54%] w-[28%] bg-[#386bc0]" />
          <span className="absolute top-[22%] right-[18%] h-[54%] w-[28%] border border-current/25" />
        </>
      );
    case "band":
      return (
        <span className="absolute top-[18%] right-[-20%] h-[38%] w-[70%] origin-center rotate-[-18deg] bg-black/10" />
      );
    case "slabs":
      return (
        <>
          <span className="absolute top-0 right-[8%] h-full w-[9%] bg-black/10" />
          <span className="absolute top-0 right-[20%] h-full w-[5%] bg-black/15" />
          <span className="absolute top-0 right-[28%] h-full w-[2px] bg-current/20" />
        </>
      );
    case "ring":
      return (
        <span className="absolute right-[-12%] bottom-[-18%] h-[70vmin] w-[70vmin] rounded-full border-[28px] border-current/10" />
      );
    case "bars":
      return (
        <>
          <span className="absolute right-[10%] top-[22%] h-[2px] w-[46%]" style={{ background: "currentColor", opacity: 0.25 }} />
          <span className="absolute right-[18%] top-[40%] h-[2px] w-[34%]" style={{ background: "currentColor", opacity: 0.2 }} />
          <span className="absolute right-[6%] top-[58%] h-[2px] w-[52%]" style={{ background: "currentColor", opacity: 0.15 }} />
        </>
      );
    case "frame":
      return (
        <span className="absolute top-[12%] right-[8%] h-[70%] w-[36%] border-[10px] border-current/10" />
      );
    case "cut":
      return (
        <span
          className="absolute right-0 top-0 h-full w-[46%] bg-black/10"
          style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)" }}
        />
      );
    default:
      return (
        <span className="absolute bottom-[-30%] left-[-10%] h-[60%] w-[50%] rounded-full bg-black/10" />
      );
  }
}
