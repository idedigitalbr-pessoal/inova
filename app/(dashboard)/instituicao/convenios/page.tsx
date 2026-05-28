import { FileSignature, Search, ShieldCheck, Download, ExternalLink, Plus, BookOpen } from "lucide-react";
import React from 'react';

export default function InstituicaoConveniosPage() {
  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto">
      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Grade e Convênios</h2>
          <p className="text-slate-500 text-sm mt-1">Gerencie os cursos elegíveis para os programas de Aprendiz e Estágio da INOVA.</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
              <Plus size={16} /> Adicionar Novo Curso
           </button>
        </div>
      </header>

      <div className="flex flex-col gap-6 flex-1 min-h-0 overflow-auto pb-6">
         {/* Painel Status Convenio Mae */}
         <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-xl p-6 text-white shadow-md relative overflow-hidden shrink-0 border border-blue-800">
            <div className="absolute right-0 top-0 bottom-0 w-64 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat"></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-sm">
                     <ShieldCheck size={28} className="text-emerald-400" />
                  </div>
                  <div>
                     <h3 className="text-lg font-bold tracking-tight text-white mb-0.5">Termo de Cooperação Integrada INOVA</h3>
                     <p className="text-blue-200 text-sm">Status: <strong className="text-emerald-400">Ativo e Homologado</strong></p>
                  </div>
               </div>
               <div className="flex items-center gap-6 divide-x divide-white/20">
                  <div className="text-center">
                     <p className="text-[10px] uppercase font-bold tracking-wider text-blue-300 mb-1">Vigência Inicial</p>
                     <p className="font-mono text-sm font-medium">10/01/2021</p>
                  </div>
                  <div className="text-center pl-6">
                     <p className="text-[10px] uppercase font-bold tracking-wider text-blue-300 mb-1">Renovação</p>
                     <p className="font-mono text-sm font-medium">31/12/2026</p>
                  </div>
                  <div className="pl-6">
                     <button className="flex items-center gap-2 text-xs font-bold bg-white/10 hover:bg-white/20 transition-colors px-3 py-1.5 rounded text-white border border-white/20">
                        <Download size={14}/> Baixar PDF
                     </button>
                  </div>
               </div>
            </div>
         </div>

         <div className="space-y-4">
            <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2"><BookOpen size={20}/> Cursos Cadastrados no Guarda-Chuva</h3>
            <p className="text-sm text-slate-500">Apenas alunos matriculados nos cursos abaixo conseguem se candidatar à vagas de Estágio na plataforma.</p>
            
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
               <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap min-w-[800px]">
                     <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                           <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Nome do Curso</th>
                           <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Ato Autorizativo (MEC/CDE)</th>
                           <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Elegibilidade</th>
                           <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Alunos Ativos</th>
                           <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 text-sm">
                        <tr className="hover:bg-slate-50 transition-colors group">
                           <td className="px-5 py-4">
                              <div className="font-bold text-slate-900">Ensino Médio Regular</div>
                              <div className="text-xs text-slate-500 mt-0.5">Base Nacional Comum</div>
                           </td>
                           <td className="px-5 py-4 text-slate-600 font-mono text-xs">
                              Parecer CEE 123/2010
                           </td>
                           <td className="px-5 py-4">
                              <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100 text-center">Jovem Aprendiz</span>
                           </td>
                           <td className="px-5 py-4">
                              <span className="font-bold text-slate-900">145</span>
                              <span className="text-xs text-slate-400 ml-1">cadastros</span>
                           </td>
                           <td className="px-5 py-4 text-right">
                              <button className="text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors">Editar Turnos</button>
                           </td>
                        </tr>

                        <tr className="hover:bg-slate-50 transition-colors group">
                           <td className="px-5 py-4">
                              <div className="font-bold text-slate-900">Técnico em Logística</div>
                              <div className="text-xs text-slate-500 mt-0.5">Eixo: Gestão e Negócios</div>
                           </td>
                           <td className="px-5 py-4 text-slate-600 font-mono text-xs">
                              Parecer CEE 456/2015
                           </td>
                           <td className="px-5 py-4 flex flex-col gap-1 items-start">
                              <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-100 text-center">Estágio</span>
                              <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100 text-center">Jovem Aprendiz</span>
                           </td>
                           <td className="px-5 py-4">
                              <span className="font-bold text-slate-900">120</span>
                              <span className="text-xs text-slate-400 ml-1">cadastros</span>
                           </td>
                           <td className="px-5 py-4 text-right">
                              <button className="text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors">Editar Turnos</button>
                           </td>
                        </tr>

                        <tr className="hover:bg-slate-50 transition-colors group">
                           <td className="px-5 py-4">
                              <div className="font-bold text-slate-900">Técnico em Administração</div>
                              <div className="text-xs text-slate-500 mt-0.5">Eixo: Gestão e Negócios</div>
                           </td>
                           <td className="px-5 py-4 text-slate-600 font-mono text-xs">
                              Parecer CEE 789/2012
                           </td>
                           <td className="px-5 py-4 flex flex-col gap-1 items-start">
                              <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-100 text-center">Estágio</span>
                              <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100 text-center">Jovem Aprendiz</span>
                           </td>
                           <td className="px-5 py-4">
                              <span className="font-bold text-slate-900">89</span>
                              <span className="text-xs text-slate-400 ml-1">cadastros</span>
                           </td>
                           <td className="px-5 py-4 text-right">
                              <button className="text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors">Editar Turnos</button>
                           </td>
                        </tr>

                        <tr className="hover:bg-slate-50/50 transition-colors group opacity-60">
                           <td className="px-5 py-4">
                              <div className="font-bold text-slate-900">Técnico em Enfermagem</div>
                              <div className="text-xs text-slate-500 mt-0.5">Eixo: Ambiente e Saúde</div>
                           </td>
                           <td className="px-5 py-4 text-slate-600 font-mono text-xs">
                              Parecer CEE 102/2005
                           </td>
                           <td className="px-5 py-4">
                              <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-100 text-center">Estágio Obrigatório</span>
                           </td>
                           <td className="px-5 py-4">
                              <span className="font-bold text-slate-900">98</span>
                              <span className="text-xs text-slate-400 ml-1">cadastros</span>
                           </td>
                           <td className="px-5 py-4 text-right">
                              <button className="text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors">Inativado</button>
                           </td>
                        </tr>
                     </tbody>
                  </table>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
