import SealMark from '@/components/shared/SealMark';

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-ink-border bg-parchment/80 backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <SealMark size={20} />
          <span className="font-outfit text-xs text-ink-secondary tracking-[0.2em] uppercase">
            Anderson Gomez Tobon
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block font-noto-sc text-[10px] text-ink-secondary/40">
            軟體工程師 · 科技 · 創新
          </span>
          <span className="font-outfit text-[11px] text-ink-secondary/30">
            © {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
