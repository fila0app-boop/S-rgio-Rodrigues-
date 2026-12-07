import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#00003C] text-[#F4F1EA]/70 border-t border-[#C6A364]/25 py-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-serif text-xl text-[#F4F1EA]">Sérgio Rodrigues</p>
          <p className="text-xs tracking-wider uppercase text-[#C6A364]/85">
            Locutor · Apresentador de Televisão · Mestre de Cerimónias
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
          <a href="#trajectoria" className="py-1 hover:text-[#C6A364] transition-colors">
            Trajectória
          </a>
          <a href="#actuacao" className="py-1 hover:text-[#C6A364] transition-colors">
            Actuação
          </a>
          <a href="#galeria" className="py-1 hover:text-[#C6A364] transition-colors">
            Em Palco
          </a>
          <a href="#instituicoes" className="py-1 hover:text-[#C6A364] transition-colors">
            Instituições
          </a>
          <a
            href="#topo"
            className="inline-flex items-center gap-1.5 py-1 text-[#C6A364] hover:text-[#F4F1EA] transition-colors whitespace-nowrap"
          >
            <span>Topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
          <span className="text-[#F4F1EA]/45">© 2026 Sérgio Rodrigues</span>
        </div>
      </div>
    </footer>
  );
}
