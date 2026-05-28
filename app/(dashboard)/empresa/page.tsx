import { Briefcase, Users, CheckCircle2, ChevronRight, ArrowRight } from "lucide-react";
import Link from 'next/link';
import React from 'react';

export default function EmpresaDashboard() {
  return (
    <div className="flex flex-col h-full w-full">
      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Portal da Empresa</h2>
          <p className="text-slate-500 text-sm mt-1">Conectando sua empresa aos melhores talentos através do programa INOVA.</p>
        </div>
        <div className="flex items-center gap-2">
           <Link href="/empresa/vagas/nova" className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
              <Briefcase size={16} /> Solicitar Nova Vaga
           </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 shrink-0">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <Briefcase size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-700">Vagas Abertas</h3>
          </div>
          <div className="text-3xl font-black text-slate-900">4</div>
          <p className="text-xs text-slate-500 mt-1 font-medium"><span className="text-emerald-600">+1</span> esse mês</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
              <Users size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-700">Em Processo</h3>
          </div>
          <div className="text-3xl font-black text-slate-900">12</div>
          <p className="text-xs text-slate-500 mt-1 font-medium">Candidatos pré-selecionados</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-700">Contratados</h3>
          </div>
          <div className="text-3xl font-black text-slate-900">8</div>
          <p className="text-xs text-slate-500 mt-1 font-medium">Programa Aprendiz / Estágio</p>
        </div>
        <div className="bg-slate-900 rounded-xl p-5 shadow-sm text-white">
          <h3 className="text-sm font-bold text-blue-400 mb-2">Seus Vínculos</h3>
          <ul className="space-y-2 mt-4 text-sm font-medium">
             <li className="flex justify-between items-center"><span className="text-slate-400">Jovem Aprendiz</span> <span className="font-bold">5 ativos</span></li>
             <li className="flex justify-between items-center"><span className="text-slate-400">Estágio</span> <span className="font-bold">3 ativos</span></li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <div className="lg:col-span-2 flex flex-col min-h-0">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col flex-1">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <h3 className="font-bold text-slate-800">Recrutamento em Andamento</h3>
              <Link href="/empresa/vagas" className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1">Ver Todas <ArrowRight size={14}/></Link>
            </div>
            <div className="divide-y divide-slate-100 overflow-auto">
              {[
                { title: 'Assistente Administrativo - Aprendiz', data: 'Aberta há 5 dias', candidatos: 4 },
                { title: 'Estágio em TI - Suporte N1', data: 'Aberta há 12 dias', candidatos: 8 },
                { title: 'Jovem Aprendiz - Logística', data: 'Aberta há 20 dias', candidatos: 0 },
              ].map((vaga, i) => (
                <div key={i} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">{vaga.title}</h4>
                    <div className="text-xs text-slate-500 mt-1 font-medium">{vaga.data}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                       <span className={`text-lg font-black leading-none ${vaga.candidatos > 0 ? 'text-slate-800' : 'text-slate-300'}`}>{vaga.candidatos}</span>
                       <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Candidatos</span>
                    </div>
                    <Link href={`/empresa/vagas/${i+1}`} className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-blue-100 hover:text-blue-700 transition-colors">
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col min-h-0">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-5 flex flex-col h-full">
             <h3 className="font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100 shrink-0">Próximas Entrevistas</h3>
             <div className="space-y-4 overflow-auto flex-1">
                <div className="flex gap-4">
                   <div className="flex flex-col items-center shrink-0 w-12 pt-1">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">OUT</span>
                      <span className="text-xl font-black text-blue-700">22</span>
                   </div>
                   <div>
                      <h4 className="font-bold text-sm text-slate-900">Mariana Souza</h4>
                      <p className="text-xs text-slate-500 font-medium">Estágio em TI • 14:00h</p>
                      <button className="text-[11px] font-bold text-blue-600 uppercase mt-1 hover:underline">Acessar Link Teams</button>
                   </div>
                </div>
                <div className="flex gap-4 opacity-70">
                   <div className="flex flex-col items-center shrink-0 w-12 pt-1">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">OUT</span>
                      <span className="text-xl font-black text-slate-700">24</span>
                   </div>
                   <div>
                      <h4 className="font-bold text-sm text-slate-900">Lucas Lima</h4>
                      <p className="text-xs text-slate-500 font-medium">Assistente Admin • 09:30h</p>
                      <button className="text-[11px] font-bold text-slate-600 uppercase mt-1 hover:underline">Ver Endereço (Presencial)</button>
                   </div>
                </div>
             </div>
             <div className="mt-4 pt-4 border-t border-slate-100 shrink-0">
                <Link href="/empresa/candidatos" className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2">
                   Ver Agenda Completa
                </Link>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
