import { Briefcase, Search, Plus, Filter, Users, Calendar, MapPin, ExternalLink, Activity } from "lucide-react";
import Link from 'next/link';
import React from 'react';

export default function EmpresaVagasPage() {
  return (
    <div className="flex flex-col h-full w-full">
      <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Minhas Vagas</h2>
          <p className="text-slate-500 text-sm mt-1">Acompanhe e gerencie as oportunidades abertas pela sua empresa.</p>
        </div>
        <div className="flex items-center gap-2">
           <Link href="/empresa/vagas/nova" className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
              <Plus size={16} /> Solicitar Nova Vaga
           </Link>
        </div>
      </header>

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm shrink-0 mb-4 flex gap-4 items-center flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Vaga</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input type="text" placeholder="Cargo, área ou código..." className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" />
          </div>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
          <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors">
            <option>Todas</option>
            <option>Abertas (Em captação)</option>
            <option>Em Triagem</option>
            <option>Finalizadas</option>
          </select>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Modalidade</label>
          <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors">
            <option>Todos</option>
            <option>Jovem Aprendiz</option>
            <option>Estágio</option>
            <option>Efetivo (CLT)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 min-h-0 overflow-auto pb-6">
        {/* Card Vaga 1 */}
        <Link href="/empresa/vagas/1" className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col min-h-[220px] group">
           <div className="p-5 border-b border-slate-100 flex-1">
              <div className="flex justify-between items-start mb-3">
                 <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100">
                    Jovem Aprendiz
                 </span>
                 <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Aberta
                 </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">Assistente Administrativo</h3>
              <p className="text-sm font-mono text-slate-400 mt-1 mb-4">Vaga #842</p>
              
              <div className="space-y-2 mt-auto">
                 <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <MapPin size={14} className="text-slate-400" /> Híbrido (São Paulo - SP)
                 </div>
                 <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <Calendar size={14} className="text-slate-400" /> Aberta em 15/10/2023
                 </div>
              </div>
           </div>
           <div className="p-4 bg-slate-50 flex items-center justify-between rounded-b-xl shrink-0">
              <div className="flex items-center gap-3">
                 <div className="flex -space-x-2">
                   <div className="w-7 h-7 rounded-full bg-slate-200 border-2 border-slate-50"></div>
                   <div className="w-7 h-7 rounded-full bg-slate-300 border-2 border-slate-50"></div>
                   <div className="w-7 h-7 rounded-full bg-slate-400 border-2 border-slate-50 flex items-center justify-center text-[10px] font-bold text-white">+2</div>
                 </div>
                 <div className="text-xs font-bold text-slate-700">4 Candidatos</div>
              </div>
              <Activity size={16} className="text-emerald-500" />
           </div>
        </Link>
        
        {/* Card Vaga 2 */}
        <Link href="/empresa/vagas/2" className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col min-h-[220px] group">
           <div className="p-5 border-b border-slate-100 flex-1">
              <div className="flex justify-between items-start mb-3">
                 <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-100">
                    Estágio
                 </span>
                 <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span> Em Triagem
                 </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">Estágio em TI - Suporte N1 e Redes</h3>
              <p className="text-sm font-mono text-slate-400 mt-1 mb-4">Vaga #840</p>
              
              <div className="space-y-2 mt-auto">
                 <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <MapPin size={14} className="text-slate-400" /> Presencial (São Paulo - SP)
                 </div>
                 <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <Calendar size={14} className="text-slate-400" /> Triagem iniciada em 18/10
                 </div>
              </div>
           </div>
           <div className="p-4 bg-slate-50 flex items-center justify-between rounded-b-xl shrink-0 border-t-2 border-slate-200">
              <div className="flex items-center gap-3">
                 <div className="flex -space-x-2 opacity-50">
                   <div className="w-7 h-7 rounded-full bg-slate-200 border-2 border-slate-50"></div>
                   <div className="w-7 h-7 rounded-full bg-slate-300 border-2 border-slate-50 flex items-center justify-center text-[10px] font-bold text-white">+6</div>
                 </div>
                 <div className="text-xs font-bold text-slate-700">8 Pré-selecionados</div>
              </div>
              <Users size={16} className="text-slate-400" />
           </div>
        </Link>
        
        {/* Card Vaga 3 */}
        <Link href="/empresa/vagas/3" className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col min-h-[220px] group opacity-70">
           <div className="p-5 border-b border-slate-100 flex-1">
              <div className="flex justify-between items-start mb-3">
                 <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100">
                    Jovem Aprendiz
                 </span>
                 <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> Finalizada
                 </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">Jovem Aprendiz - Logística</h3>
              <p className="text-sm font-mono text-slate-400 mt-1 mb-4">Vaga #712</p>
              
              <div className="space-y-2 mt-auto">
                 <div className="flex items-center gap-2 text-xs text-slate-600 font-medium tracking-wide">
                    2 Contratados no Processo
                 </div>
              </div>
           </div>
           <div className="p-4 bg-slate-50 flex items-center justify-between rounded-b-xl shrink-0">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest text-center w-full">Vaga Encerrada em Set/2023</div>
           </div>
        </Link>
      </div>
    </div>
  );
}
