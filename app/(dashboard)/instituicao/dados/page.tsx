import { MapPin, Mail, Search, Edit2, ShieldCheck, GraduationCap, Building } from "lucide-react";
import React from 'react';

export default function InstituicaoDadosPage() {
  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto">
      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Dados da Instituição</h2>
          <p className="text-slate-500 text-sm mt-1">Visualize e atualize as informações do seu polo de ensino cadastrado.</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-200 transition-colors shadow-sm">
              <Edit2 size={16} /> Atualizar Cadastro
           </button>
        </div>
      </header>

      <div className="flex flex-col gap-6 flex-1 min-h-0 overflow-auto">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden shrink-0">
          <div className="bg-slate-900 px-6 py-8 text-white relative">
             <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-full uppercase tracking-wider backdrop-blur-sm border border-emerald-500/30">
                  <ShieldCheck size={14} /> Convênio Ativo
                </span>
             </div>
             <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-xl bg-white border-2 border-slate-700 flex items-center justify-center text-slate-900 shadow-md">
                   <GraduationCap size={32} />
                </div>
                <div>
                   <h3 className="text-2xl font-black tracking-tight">ETEC Professor Camargo Aranha</h3>
                   <p className="text-slate-400 font-mono mt-1 text-sm">Cód. MEC: 35001234 • CNPJ: 62.823.258/0001-09</p>
                </div>
             </div>
          </div>
          <div className="p-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Mantenedora</h4>
                  <p className="text-sm font-semibold text-slate-900 flex items-center gap-2"><Building size={14} className="text-slate-500"/> Centro Estadual de Educação Tecnológica Paula Souza (CEETEPS)</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Nível de Ensino Ofertado</h4>
                  <p className="text-sm font-semibold text-slate-900">Ensino Médio e Educação Profissional Técnica de Nível Médio</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Diretor Escolar</h4>
                  <p className="text-sm font-semibold text-slate-900">Drª. Helena Alves de Medeiros</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Ano Letivo Base</h4>
                  <p className="text-sm font-semibold text-slate-900">2023</p>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 shrink-0">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
             <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4 flex items-center gap-2"><MapPin size={18} className="text-slate-400" /> Endereço do Polo Escolar</h3>
             <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Rua / Avenida</h4>
                  <p className="text-sm font-semibold text-slate-900">Rua Marcial, 25</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Bairro</h4>
                    <p className="text-sm font-semibold text-slate-900">Mooca</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">CEP</h4>
                    <p className="text-sm font-semibold text-slate-900 font-mono">03169-040</p>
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
             <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4 flex items-center gap-2"><Mail size={18} className="text-slate-400"/> Contatos Relator de Estágios</h3>
             <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Coordenador(a) Pedagógico ou de Estágios</h4>
                  <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                     <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold">CF</span>
                     Carlos Fernando Silva
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">E-mail Institucional</h4>
                  <p className="text-sm font-semibold text-slate-900">carlos.silva@etec.sp.gov.br</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Telefone da Secretaria</h4>
                  <p className="text-sm font-semibold text-slate-900 font-mono">(11) 2694-1111</p>
                </div>
                <div className="pt-2">
                  <button className="text-xs font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wide flex items-center gap-1 transition-colors">
                     <Search size={14} /> Histórico de Contatos
                  </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
