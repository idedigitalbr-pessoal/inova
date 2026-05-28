'use client';

import { useParams } from 'next/navigation';
import { MapPin, Building, Briefcase, Calendar, Clock, ChevronLeft, Share2, CheckCircle2, AlertTriangle } from "lucide-react";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getVacancyById, Vacancy, getApplications, applyToVacancy } from '@/lib/db';

export default function DetalheVagaPage() {
  const params = useParams();
  const idStr = String(params?.id || '842');
  
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [isApplied, setIsApplied] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const loadInfo = () => {
      const v = getVacancyById(idStr);
      if (v) {
        setVacancy(v);
        // Check if Marcos (CPF "234.567.890-11") has already applied
        const apps = getApplications();
        const hasAppObj = apps.some(a => a.candidateCpf === "234.567.890-11" && String(a.vacancyId) === String(v.id));
        setIsApplied(hasAppObj);
      }
    };

    loadInfo();
    window.addEventListener('inova_db_updated', loadInfo);
    return () => {
      window.removeEventListener('inova_db_updated', loadInfo);
    };
  }, [idStr]);

  const handleApply = () => {
    if (!vacancy) return;
    applyToVacancy("234.567.890-11", vacancy.id);
    setIsApplied(true);
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
       navigator.clipboard.writeText(window.location.href);
       setCopied(true);
       setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!vacancy) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] gap-3">
        <AlertTriangle className="text-amber-500" size={36} />
        <p className="text-slate-800 font-bold">Vaga não encontrada</p>
        <Link href="/candidato/vagas" className="text-blue-600 hover:underline text-sm font-semibold">
           Voltar para busca
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 h-full w-full max-w-5xl mx-auto pb-12">
      <Link href="/candidato/vagas" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors self-start">
         <ChevronLeft size={16} /> Voltar para Vagas
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
         <div className="flex-1 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center shrink-0">
                        <Building className="text-blue-600" size={32} />
                     </div>
                     <div>
                        <div className="flex items-center gap-3 mb-1">
                           <h1 className="text-2xl font-bold text-slate-900">{vacancy.title}</h1>
                        </div>
                        <p className="text-lg text-slate-600 font-medium">{vacancy.companyName}</p>
                     </div>
                  </div>
                  <div className="flex gap-2">
                     <button 
                       onClick={handleCopyLink}
                       className="px-3.5 h-10 flex items-center justify-center gap-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors shrink-0 text-sm font-semibold"
                     >
                        <Share2 size={16} />
                        {copied ? 'Copiado!' : 'Compartilhar'}
                     </button>
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-slate-100">
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Localização</span>
                     <span className="text-sm font-semibold flex items-center gap-1.5"><MapPin size={16} className="text-slate-400"/> {vacancy.city}, {vacancy.state}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Modalidade</span>
                     <span className="text-sm font-semibold flex items-center gap-1.5"><Briefcase size={16} className="text-slate-400"/> {vacancy.type === 'estagio' ? 'Estágio' : 'Jovem Aprendiz'}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Carga Horária</span>
                     <span className="text-sm font-semibold flex items-center gap-1.5"><Clock size={16} className="text-slate-400"/> {vacancy.workload || '6h Diárias'}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Publicada</span>
                     <span className="text-sm font-semibold flex items-center gap-1.5"><Calendar size={16} className="text-slate-400"/> {vacancy.createdDaysAgo === 0 ? 'Hoje' : `Há ${vacancy.createdDaysAgo} dias`}</span>
                  </div>
               </div>

               <div className="mt-8 space-y-8">
                  <section>
                     <h3 className="text-lg font-bold text-slate-900 mb-3">Sobre a Vaga</h3>
                     <div className="text-slate-600 text-sm leading-relaxed space-y-4">
                        <p>{vacancy.description}</p>
                     </div>
                  </section>
                  <section>
                     <h3 className="text-lg font-bold text-slate-900 mb-3">Requisitos</h3>
                     <div className="text-slate-600 text-sm leading-relaxed space-y-2">
                        <ul className="list-disc pl-5 space-y-1.5">
                           {vacancy.requirements.map((req, index) => (
                             <li key={index}>{req}</li>
                           ))}
                        </ul>
                     </div>
                  </section>
                  {vacancy.salary && (
                     <section className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Bolsa-Auxílio / Remuneração</h4>
                        <p className="text-xl font-extrabold text-blue-700">{vacancy.salary}</p>
                     </section>
                  )}
               </div>
            </div>
         </div>

         <div className="w-full lg:w-80 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sticky top-6">
               {!isApplied ? (
                  <>
                     <h3 className="font-bold text-slate-900 mb-2 text-base">Interessado nesta vaga?</h3>
                     <p className="text-sm text-slate-600 mb-6">Seu currículo único do programa INOVA será enviado para a triagem técnica da vaga.</p>
                     
                     <div className="p-4 bg-blue-50 text-blue-800 text-sm rounded-lg mb-6 border border-blue-100 flex items-start gap-3 relative">
                        <span className="relative flex h-2 w-2 shrink-0 mt-1.5">
                           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                           <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Seu currículo único está visível e pronto para encaminhamento automático.
                     </div>

                     <button 
                       onClick={handleApply}
                       className="w-full py-3 px-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm"
                     >
                        Confirmar Interesse
                     </button>
                  </>
               ) : (
                  <div className="text-center">
                     <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-xs">
                        <CheckCircle2 size={32} />
                     </div>
                     <h3 className="font-bold text-slate-900 mb-2">Interesse Manifestado!</h3>
                     <p className="text-sm text-slate-600 mb-6">Você indicou interesse na vaga operacional. A equipe do Backoffice INOVA fará a triagem avançada do seu currículo.</p>
                     <Link href="/candidato/candidaturas" className="block w-full py-2 px-4 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors text-sm">
                        Ver Minhas Candidaturas
                     </Link>
                  </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
}
