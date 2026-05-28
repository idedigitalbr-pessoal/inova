import { Search, UserCheck, UserPlus, Shield, ShieldAlert, Mail } from "lucide-react";
import React from 'react';

export default function ContasPage() {
  return (
    <div className="flex flex-col h-full w-full">
      <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Gestão de Contas</h2>
          <p className="text-slate-500 text-sm mt-1">Gerencie acessos da equipe interna e parceiros institucionais.</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">
              <UserPlus size={16} /> Nova Conta de Acesso
           </button>
        </div>
      </header>

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm shrink-0 mb-4 flex gap-4 items-center flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Usuário</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input type="text" placeholder="Nome, E-mail ou CPF..." className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" />
          </div>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Papel / Perfil</label>
          <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors">
            <option>Todos os Perfis</option>
            <option>Administrador</option>
            <option>Analista de Triagem</option>
            <option>Representante Empresa</option>
          </select>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
          <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors">
            <option>Ativos e Inativos</option>
            <option>Apenas Ativos</option>
            <option>Apenas Inativos</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Identificação</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Papel de Acesso</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Último Acesso</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <tr className="hover:bg-blue-50/50 transition-colors group">
                <td className="px-5 py-3 align-top">
                  <div className="font-bold text-slate-900">Marcela Fontes Guimarães</div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5"><Mail size={12}/> marcela.admin@inova.org</div>
                </td>
                <td className="px-5 py-3 align-top">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded"><Shield size={14} className="text-slate-500"/> Administrador</span>
                </td>
                <td className="px-5 py-3 align-top text-slate-600">
                  <div className="font-medium text-slate-800">Hoje, 08:31</div>
                </td>
                <td className="px-5 py-3 align-top">
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Conta Ativa</span>
                </td>
                <td className="px-5 py-3 align-top text-right space-x-2">
                   <button className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">Editar Níveis</button>
                </td>
              </tr>

              <tr className="hover:bg-blue-50/50 transition-colors group">
                <td className="px-5 py-3 align-top">
                  <div className="font-bold text-slate-900">Roberto Almeida Sales</div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5"><Mail size={12}/> roberto.rh@techsolutions.com</div>
                </td>
                <td className="px-5 py-3 align-top">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded"><UserCheck size={14} className="text-blue-500"/> Empresa Parceira</span>
                </td>
                <td className="px-5 py-3 align-top text-slate-600">
                  <div className="font-medium text-slate-800">Ontem, 14:20</div>
                </td>
                <td className="px-5 py-3 align-top">
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Conta Ativa</span>
                </td>
                <td className="px-5 py-3 align-top text-right space-x-2">
                   <button className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">Editar Níveis</button>
                </td>
              </tr>

              <tr className="hover:bg-slate-50 transition-colors group opacity-70">
                <td className="px-5 py-3 align-top">
                  <div className="font-bold text-slate-900">Silvia Martins</div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5"><Mail size={12}/> silvia.triagem@inova.org</div>
                </td>
                <td className="px-5 py-3 align-top">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded">Analista de Triagem</span>
                </td>
                <td className="px-5 py-3 align-top text-slate-600">
                  <div className="font-medium text-slate-500">15/09/2023</div>
                </td>
                <td className="px-5 py-3 align-top">
                  <span className="inline-flex items-center gap-1.5 text-rose-600 text-xs font-bold uppercase tracking-wider"><ShieldAlert size={14}/> Suspensa</span>
                </td>
                <td className="px-5 py-3 align-top text-right space-x-2">
                   <button className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors">Reativar</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="shrink-0 border-t border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Total de 12 contas ativas</span>
        </div>
      </div>
    </div>
  );
}
