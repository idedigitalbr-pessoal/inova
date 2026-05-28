import { Megaphone, Search, Bell, AlertTriangle, Info, Clock, Plus } from "lucide-react";
import React from 'react';

export default function AvisosPage() {
  return (
    <div className="flex flex-col h-full w-full">
      <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Comunicados e Avisos</h2>
          <p className="text-slate-500 text-sm mt-1">Gere avisos massivos para candidatos e empresas vinculadas.</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
              <Plus size={16} /> Novo Comunicado
           </button>
        </div>
      </header>

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm shrink-0 mb-4 flex gap-4 items-center flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Comunicado</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input type="text" placeholder="Assunto ou termo..." className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" />
          </div>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Público-Alvo</label>
          <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors">
            <option>Todos</option>
            <option>Candidatos</option>
            <option>Empresas Parceiras</option>
            <option>Time Interno</option>
          </select>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
          <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors">
            <option>Todos Ativos</option>
            <option>Rascunho</option>
            <option>Expirados</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
         <div className="lg:col-span-2 overflow-auto flex flex-col gap-4">
            {/* Aviso Item */}
            <div className="bg-white border text-left border-slate-200 rounded-xl p-5 shadow-sm hover:border-slate-300 transition-colors">
               <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                        <Megaphone size={16} />
                     </div>
                     <div>
                        <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded">Para: Todos os Candidatos</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                     <Clock size={14} /> Vigente: 10/10 a 20/10
                  </div>
               </div>
               <h3 className="font-bold text-slate-900 text-lg mb-2">Evento de Orientação Profissional INOVA</h3>
               <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                  No dia 22 de Outubro realizaremos um aulão online focado em entrevistas e postura profissional. Todos os currículos base cadastrados na plataforma terão acesso prioritário ao link da sala.
               </p>
               <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Visualizado por 842 candidatos</span>
                  <button className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">Editar Aviso</button>
               </div>
            </div>

            <div className="bg-white border text-left border-slate-200 rounded-xl p-5 shadow-sm hover:border-slate-300 transition-colors">
               <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                        <AlertTriangle size={16} />
                     </div>
                     <div>
                        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded">Para: Empresas Parceiras</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                     <Clock size={14} /> Vigente: 01/10 a 05/10 (Encerrado)
                  </div>
               </div>
               <h3 className="font-bold text-slate-900 text-lg mb-2">Manutenção Programada no Sistema de Triagem</h3>
               <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                  Aviso de indisponibilidade programada da área de recrutamento. No próximo sábado o banco de currículos será espelhado para backup contínuo, pausando a admissão.
               </p>
               <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Enviado em 30/09/2023</span>
                  <button className="text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors">Ver Relatório de Entrega</button>
               </div>
            </div>
         </div>

         {/* Painel Lateral */}
         <div className="flex flex-col gap-4">
            <div className="bg-slate-900 rounded-xl p-5 text-white shadow-sm">
               <h3 className="font-bold flex items-center gap-2 mb-2"><Bell size={18} className="text-blue-400"/> Central de Comunicados</h3>
               <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Os avisos gerados aqui aparecerão como banner ou notificação pop-up direto no dashboard do público selecionado e disparam e-mail passivo.
               </p>
               <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="bg-slate-800 rounded p-3">
                     <div className="text-2xl font-bold">1</div>
                     <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Ativos</div>
                  </div>
                  <div className="bg-slate-800 rounded p-3">
                     <div className="text-2xl font-bold text-slate-300">14</div>
                     <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Histórico</div>
                  </div>
               </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 shadow-sm">
               <h3 className="font-bold text-blue-900 flex items-center gap-2 text-sm mb-2"><Info size={16} /> Dica Operacional</h3>
               <p className="text-blue-800/80 text-xs leading-relaxed">
                  Para alta urgência ou chamamento geral para entrevistas, priorize o envio de Email Direto pela aba de &quot;Banco de Currículos&quot;. Use esse mural para informes amplos, comunicados e prazos.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
