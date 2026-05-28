import { Building, Mail, Phone, MapPin, Search, Edit2, ShieldCheck, FileText } from "lucide-react";
import React from 'react';

export default function EmpresaDadosPage() {
  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto">
      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Dados da Empresa</h2>
          <p className="text-slate-500 text-sm mt-1">Visualize e atualize as informações cadastrais da sua empresa.</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-200 transition-colors shadow-sm">
              <Edit2 size={16} /> Solicitar Alteração
           </button>
        </div>
      </header>

      <div className="flex flex-col gap-6 flex-1 min-h-0 overflow-auto">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden shrink-0">
          <div className="bg-slate-900 px-6 py-8 text-white relative">
             <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-full uppercase tracking-wider backdrop-blur-sm border border-emerald-500/30">
                  <ShieldCheck size={14} /> Parceiro Homologado
                </span>
             </div>
             <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-xl bg-white border-2 border-slate-700 flex items-center justify-center text-slate-900 shadow-md">
                   <Building size={32} />
                </div>
                <div>
                   <h3 className="text-2xl font-black tracking-tight">TechSolutions Brasil Ltda</h3>
                   <p className="text-slate-400 font-mono mt-1 text-sm">CNPJ: 12.345.678/0001-90</p>
                </div>
             </div>
          </div>
          <div className="p-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Razão Social</h4>
                  <p className="text-sm font-semibold text-slate-900">TechSolutions Desenvolvimento de Software e Inovação Ltda.</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Ramo de Atividade</h4>
                  <p className="text-sm font-semibold text-slate-900">Tecnologia da Informação (Desenvolvimento Sustentável)</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Porte</h4>
                  <p className="text-sm font-semibold text-slate-900">Média Empresa (50 - 200 funcionários)</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Data de Afiliação INOVA</h4>
                  <p className="text-sm font-semibold text-slate-900">15 de Março de 2022</p>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 shrink-0">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
             <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4 flex items-center gap-2"><MapPin size={18} className="text-slate-400" /> Endereço Sede</h3>
             <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Logradouro</h4>
                  <p className="text-sm font-semibold text-slate-900">Av. das Nações Unidas, 14401 - Torre Tarumã, Conj. 82</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Bairro</h4>
                    <p className="text-sm font-semibold text-slate-900">Chácara Santo Antônio</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">CEP</h4>
                    <p className="text-sm font-semibold text-slate-900 font-mono">04794-000</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Cidade</h4>
                    <p className="text-sm font-semibold text-slate-900">São Paulo</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Estado</h4>
                    <p className="text-sm font-semibold text-slate-900">SP</p>
                  </div>
                </div>
             </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
             <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4 flex items-center gap-2"><Mail size={18} className="text-slate-400"/> Contatos Oficiais</h3>
             <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Responsável RH / Recrutamento</h4>
                  <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                     <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold">RS</span>
                     Roberto Sales
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">E-mail Corporativo</h4>
                  <p className="text-sm font-semibold text-slate-900">roberto.rh@techsolutions.com</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Telefone / WhatsApp</h4>
                  <p className="text-sm font-semibold text-slate-900 font-mono">(11) 98765-4321</p>
                </div>
                <div className="pt-2">
                  <button className="text-xs font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wide flex items-center gap-1 transition-colors">
                     <Search size={14} /> Ver Outros Contatos
                  </button>
                </div>
             </div>
          </div>
        </div>
        
        <div className="pt-2">
          <p className="text-xs text-slate-500 text-center">Para alterar os dados base do CNPJ (Razão Social ou Endereço Sede), você deve anexar o novo cartão CNPJ via solicitação de alteração.</p>
        </div>
      </div>
    </div>
  );
}
