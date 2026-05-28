'use client';

import { Pencil, Download, Target, GraduationCap, Briefcase, ChevronRight, Check } from "lucide-react";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCandidateByCpf, Candidate, resetDatabase } from '@/lib/db';

export default function MeuCurriculoPage() {
  const [candidate, setCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    // Load default candidate (Marcos)
    const loadCandObj = () => {
      const cand = getCandidateByCpf("234.567.890-11");
      if (cand) {
        setCandidate(cand);
      }
    };

    loadCandObj();
    
    window.addEventListener('inova_db_updated', loadCandObj);
    return () => {
      window.removeEventListener('inova_db_updated', loadCandObj);
    };
  }, []);

  if (!candidate) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Calculate age
  const ageStr = candidate.age ? `${candidate.age} anos` : '';

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto pb-12">
      <header className="shrink-0 flex sm:flex-row flex-col sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Meu Currículo</h1>
          <p className="text-slate-500 mt-1">Sua identidade central (1 por conta) para vagas INOVA.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Download size={16} /> Imprimir / PDF
          </button>
          <Link href="/candidato/curriculo/cadastro" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            <Pencil size={16} /> Editar Currículo
          </Link>
        </div>
      </header>

      {/* Curriculum View layout */}
      <div className="flex flex-col lg:flex-row gap-8">
         <div className="flex-1 space-y-8">
            {/* Header section (Personal info) */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
               <div className="flex items-center justify-between mb-6">
                 <div>
                    <h2 className="text-3xl font-bold text-slate-900">{candidate.name}</h2>
                    <p className="text-blue-600 font-medium text-lg mt-1">
                      Busca: {candidate.type === 'aprendiz' ? 'Jovem Aprendiz' : candidate.type === 'estagio' ? 'Estágio' : 'Jovem Aprendiz / Estágio'}
                    </p>
                 </div>
                 <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden shrink-0">
                    <img src={`https://i.pravatar.cc/150?u=${encodeURIComponent(candidate.cpf)}`} alt={candidate.name} className="w-full h-full object-cover" />
                 </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8 text-sm text-slate-600">
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">E-mail</span>
                     <span className="font-semibold text-slate-800">{candidate.email}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Celular</span>
                     <span className="font-semibold text-slate-800">{candidate.phone}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">WhatsApp</span>
                     <span className="font-semibold text-slate-800">{candidate.whatsapp || '-'}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">CPF / Idade</span>
                     <span>{candidate.cpf} • {ageStr}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Gênero / Estado Civil</span>
                     <span>{candidate.gender} • {candidate.maritalStatus}</span>
                  </div>
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">RG / CNH</span>
                     <span>{candidate.rg || 'Não informado'} • CNH: {candidate.cnh || '-'}</span>
                  </div>
                  <div className="lg:col-span-2">
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Localização</span>
                     <span>{candidate.address}, {candidate.number} {candidate.complement ? `- ${candidate.complement}` : ''} • {candidate.neighborhood} • {candidate.city}/{candidate.state} • CEP {candidate.cep}</span>
                  </div>
               </div>
            </div>

            {/* Objective */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
               <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <Target size={20} className="text-slate-400" />
                  Perfil e Objetivo
               </h3>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {candidate.objective || "Nenhum objetivo cadastrado até o momento. Clique em editar para preencher."}
               </p>
            </div>

            {/* Education */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
               <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                  <GraduationCap size={20} className="text-slate-400" />
                  Formação Acadêmica
               </h3>
               {candidate.education && candidate.education.length > 0 ? (
                 <div className="relative pl-6 border-l-2 border-slate-100 space-y-6">
                    {candidate.education.map((edu, idx) => (
                      <div key={idx} className="relative">
                         <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-600"></div>
                         <h4 className="font-semibold text-slate-900">{edu.level} {edu.name ? `- ${edu.name}` : ''} ({edu.status})</h4>
                         <p className="text-slate-600 text-sm mt-1">{edu.institution}</p>
                         <p className="text-slate-400 text-xs mt-1 font-medium">Conclusão: {edu.conclusion || 'N/A'} • {edu.period ? `Série/Semestre: ${edu.period} •` : ''} Turno: {edu.shift || 'Manhã'} • Modalidade: {edu.modality || 'Presencial'}</p>
                      </div>
                    ))}
                 </div>
               ) : (
                 <p className="text-sm text-slate-500">Nenhuma formação cadastrada.</p>
               )}
            </div>

            {/* Cursos Complementares */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
               <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <GraduationCap size={20} className="text-slate-400" />
                  Cursos & Idiomas
               </h3>
               <div className="space-y-4 text-sm text-slate-600">
                  <div>
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-2">Cursos</span>
                     {candidate.courses && candidate.courses.length > 0 ? (
                       <div className="flex flex-wrap gap-2">
                         {candidate.courses.map((course, idx) => (
                           <span key={idx} className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-xs font-semibold">
                             {course}
                           </span>
                         ))}
                       </div>
                     ) : (
                       <span className="text-slate-400 text-xs">Nenhum curso cadastrado.</span>
                     )}
                  </div>
                  <div className="pt-2">
                     <span className="block text-slate-400 font-medium text-xs uppercase tracking-wider mb-2">Idiomas</span>
                     {candidate.languages && candidate.languages.length > 0 ? (
                       <div className="flex flex-wrap gap-2">
                         {candidate.languages.map((lang, idx) => (
                           <span key={idx} className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 text-xs font-semibold">
                             {lang}
                           </span>
                         ))}
                       </div>
                     ) : (
                       <span className="text-slate-400 text-xs">Nenhum idioma cadastrado.</span>
                     )}
                  </div>
               </div>
            </div>

            {/* Experience */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
               <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                  <Briefcase size={20} className="text-slate-400" />
                  Experiência Profissional
               </h3>
               {candidate.experiences && candidate.experiences.length > 0 ? (
                  <div className="relative pl-6 border-l-2 border-slate-100 space-y-6">
                     {candidate.experiences.map((exp, idx) => (
                       <div key={idx} className="relative">
                          <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-100 border-2 border-slate-400"></div>
                          <h4 className="font-semibold text-slate-900">{exp.role} {exp.area ? `(Área: ${exp.area})` : ''}</h4>
                          <p className="text-slate-600 text-sm mt-1">{exp.company}</p>
                          <p className="text-slate-400 text-xs mt-1 font-medium pb-2">
                             Período: {exp.current ? `Até o momento (Início: ${exp.startDate || exp.duration || 'N/A'})` : `${exp.startDate || exp.duration} a ${exp.endDate || 'N/A'}`}
                          </p>
                          {exp.description && (
                             <p className="text-slate-500 text-sm italic py-1 border-t border-slate-100">&quot;{exp.description}&quot;</p>
                          )}
                       </div>
                     ))}
                  </div>
               ) : (
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-5 text-center">
                     <p className="text-slate-500 text-sm">Em busca da primeira oportunidade profissional através do programa Jovem Aprendiz / Estágio INOVA.</p>
                  </div>
               )}
            </div>
         </div>

         {/* Sidebar Stats and Status */}
         <div className="w-full lg:w-72 shrink-0 space-y-6">
            <div className="bg-blue-900 rounded-xl p-6 text-white shadow-sm">
               <h3 className="font-semibold text-blue-100 mb-1 text-sm uppercase tracking-wider">Status do Currículo</h3>
               <div className="flex items-center gap-2 mt-2">
                  <div className={`w-3 h-3 rounded-full ${
                    candidate.status === 'Disponível' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' :
                    candidate.status === 'Em Processo' ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]' :
                    candidate.status === 'Contratado' ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]' :
                    'bg-slate-400'
                  }`}></div>
                  <span className="font-bold text-xl">{candidate.status || 'Ativo e Visível'}</span>
               </div>
               <p className="text-blue-200 text-sm mt-4 leading-relaxed">
                  {candidate.status === 'Disponível' && 'Seu currículo é catalogado no banco nacional de triagens avançadas.'}
                  {candidate.status === 'Em Processo' && 'Você está sob análise em uma de nossas vagas ativas no backoffice.'}
                  {candidate.status === 'Contratado' && 'Parabéns! Sua contratação foi concretizada com sucesso pelo programa.'}
                  {candidate.status === 'Incompleto' && 'Complete todas as etapas do cadastro para permitir triagem comercial.'}
               </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
               <h3 className="font-semibold text-slate-800 mb-4 text-sm tracking-tight">Atividade Recente</h3>
               <div className="space-y-4">
                  <div className="flex gap-3">
                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                     <div>
                        <p className="text-sm font-medium text-slate-700">Currículo Sincronizado</p>
                        <p className="text-xs text-slate-400 mt-0.5">Sincronizado via LocalStorage</p>
                     </div>
                  </div>
                  <div className="flex gap-3 items-center pt-2">
                    <Link href="/candidato/candidaturas" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors flex items-center">
                       Visualizar minhas vagas <ChevronRight size={16} className="ml-1" />
                    </Link>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
