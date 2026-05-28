'use client';

import { FileText, Briefcase, ChevronRight, AlertCircle, CheckCircle2, User, HelpCircle, Search, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from 'react';
import { getCandidateByCpf, getApplications, Candidate } from '@/lib/db';

export default function CandidatoPage() {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [applicationCount, setApplicationCount] = useState(0);

  useEffect(() => {
    const loadData = () => {
      const cand = getCandidateByCpf("234.567.890-11");
      if (cand) {
        setCandidate(cand);
      }
      
      // Calculate applications count for Marcos
      const totalApps = getApplications().filter(a => a.candidateCpf === "234.567.890-11").length;
      setApplicationCount(totalApps);
    };

    loadData();
    window.addEventListener('inova_db_updated', loadData);
    return () => {
      window.removeEventListener('inova_db_updated', loadData);
    };
  }, []);

  const hasCurriculum = candidate && candidate.education && candidate.education.length > 0;

  return (
    <div className="flex flex-col gap-8 h-full">
      <header className="shrink-0">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Olá, {candidate?.name || 'Marcos'}!</h1>
        <p className="text-slate-500 mt-1">Acompanhe seu progresso e encontre as melhores oportunidades operacionais de Salvador e região.</p>
      </header>

      {/* Progress / Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shrink-0 relative overflow-hidden shadow-sm">
        <div className="absolute right-0 top-0 opacity-10">
          <Briefcase size={240} className="-mt-12 -mr-12" />
        </div>
        
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-white/20 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">Seu Progresso</span>
          </div>
          <h2 className="text-xl md:text-2xl font-semibold mb-2">
            {hasCurriculum ? 'Seu currículo único está pronto e publicado!' : 'Sua jornada operacional começa no seu currículo'}
          </h2>
          <p className="text-blue-100 max-w-xl text-sm leading-relaxed">
            O INOVA centraliza todas as triagens avançadas em um **currículo único unificado** para proteger a sua jornada profissional contra duplicidades em outras instituições.
          </p>
        </div>
        
        <div className="relative z-10 w-full md:w-auto shrink-0">
          {!hasCurriculum ? (
            <Link href="/candidato/curriculo/cadastro" className="block w-full md:w-auto text-center bg-white text-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-xs">
              Criar meu Currículo Único
            </Link>
          ) : (
            <Link href="/candidato/curriculo" className="block w-full md:w-auto text-center bg-white text-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-xs">
              Visualizar Currículo Ativo
            </Link>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 items-start">
        {/* Left Column (Main Actions) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-850 text-sm flex items-center gap-2">
                <FileText className="text-blue-600" size={18} />
                Status do seu Currículo Unificado
              </h3>
            </div>
            <div className="p-6">
              {!hasCurriculum ? (
                 <div className="flex flex-col items-center justify-center text-center py-6">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                       <FileText className="text-slate-405" size={32} />
                    </div>
                    <h4 className="text-base font-bold text-slate-800 mb-1">Você ainda não possui formação acadêmica inserida</h4>
                    <p className="text-slate-500 text-sm max-w-md mb-6">Complete as etapas do construtor de currículo para habilitar triagens automáticas e encaminhamentos imediatos pelo backoffice.</p>
                    <Link href="/candidato/curriculo/cadastro" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-xs">
                       Começar Preenchimento
                    </Link>
                 </div>
              ) : (
                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center shrink-0 border border-emerald-100">
                       <CheckCircle2 className="text-emerald-500" size={24} />
                    </div>
                    <div className="flex-1">
                       <h4 className="text-base font-bold text-slate-900">Currículo Ativo e Visível</h4>
                       <p className="text-slate-500 text-sm mt-1 leading-relaxed">Você está qualificado para participar do programa operacional. Nossos triadores de backoffice já podem filtrar suas competências.</p>
                       <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                          <div>
                             <p className="text-xs text-slate-400 uppercase font-black tracking-wider mb-1">Status de Disponibilidade</p>
                             <p className="text-sm font-bold text-emerald-600 flex items-center gap-1.5">
                               <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                               {candidate?.status || 'Disponível'}
                             </p>
                          </div>
                          <div>
                             <p className="text-xs text-slate-400 uppercase font-black tracking-wider mb-1">Candidaturas Ativas</p>
                             <p className="text-sm font-bold text-slate-700">{applicationCount} {applicationCount === 1 ? 'vaga' : 'vagas'}</p>
                          </div>
                       </div>
                    </div>
                 </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/candidato/vagas" className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:border-blue-300 hover:shadow-md transition-all group">
              <div className="w-10 h-10 bg-slate-50 group-hover:bg-blue-50 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <Briefcase className="text-slate-500 group-hover:text-blue-600 transition-colors" size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-850 mb-1 group-hover:text-blue-700 transition-colors">Explorar Vagas</h3>
              <p className="text-sm text-slate-500 mb-4 flex-1">Encontre vagas ativas compatíveis com o seu programa (Estágio vs Aprendiz).</p>
              <div className="flex items-center text-sm font-bold text-blue-600">
                Ver oportunidades <ChevronRight size={16} className="ml-1" />
              </div>
            </Link>

            <Link href="/candidato/candidaturas" className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:border-blue-300 hover:shadow-md transition-all group">
              <div className="w-10 h-10 bg-slate-50 group-hover:bg-blue-50 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <Search className="text-slate-500 group-hover:text-blue-600 transition-colors" size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-850 mb-1 group-hover:text-blue-700 transition-colors">Minhas Candidaturas</h3>
              <p className="text-sm text-slate-500 mb-4 flex-1">Acompanhe real-time se o seu currículo foi pré-selecionado ou encaminhado para TCE.</p>
              <div className="flex items-center text-sm font-bold text-blue-600">
                Acompanhar processos <ChevronRight size={16} className="ml-1" />
              </div>
            </Link>
          </div>
        </div>

        {/* Right Column (Sidebar-like info) */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-xl p-5 text-white shadow-sm relative overflow-hidden border border-slate-805">
             <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/30 rounded-full blur-2xl"></div>
             <h3 className="font-bold text-sm mb-2 relative z-10 flex items-center gap-2">
                <AlertCircle size={18} className="text-blue-400" />
                Regulamento INOVA
             </h3>
             <p className="text-slate-350 text-xs leading-relaxed relative z-10">
                Mantenha seu comprovante de frequência escolar em mãos. O documento de matrícula ativa é legalmente exigível para a assinatura rápida dos Termos de Compromisso de Estágio (TCE).
             </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
             <h3 className="font-bold text-slate-800 mb-4 text-xs uppercase tracking-wider">Atalhos Rápidos</h3>
             <div className="space-y-2">
                <Link href="/candidato/configuracoes" className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-xs transition-all text-slate-500">
                         <User size={16} />
                      </div>
                      <span className="text-xs font-semibold text-slate-705 group-hover:text-slate-900">Configurações da Conta</span>
                   </div>
                   <ChevronRight size={16} className="text-slate-400" />
                </Link>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
