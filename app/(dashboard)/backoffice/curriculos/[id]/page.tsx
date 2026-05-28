'use client';

import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Mail, Download, LinkIcon, User, MapPin, Target, GraduationCap, Briefcase, BookOpen, Star, AlertTriangle, FileText, CheckCircle2, Search, Trash2, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from 'react';
import { getCandidateByCpf, Candidate, getVacancies, Vacancy, getApplications, linkCandidateToVacancy, evaluateCandidateResume, updateApplicationStage, removeApplication, Application } from "@/lib/db";

interface RichProcess {
  application: Application;
  vacancy?: Vacancy;
}

export default function DetalheCurriculoPage() {
  const params = useParams();
  const router = useRouter();
  
  // Resolve either ID or CPF
  const idStr = String(params?.id || '456.123.789-10');
  const decodedId = decodeURIComponent(idStr);

  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [processes, setProcesses] = useState<RichProcess[]>([]);
  
  // Evaluation State
  const [rating, setRating] = useState(0);
  const [note, setNote] = useState('');
  const [isEditingEvaluation, setIsEditingEvaluation] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Link vacancy modal / select
  const [selectedVacancyId, setSelectedVacancyId] = useState('');
  const [isLinking, setIsLinking] = useState(false);

  useEffect(() => {
    const loadCandidateDetails = () => {
      // Find candidate
      const cand = getCandidateByCpf(decodedId);
      if (cand) {
        setCandidate(cand);
        setRating(cand.rating || 0);
        setNote(cand.internalNote || '');
        
        // Find processes for this candidate
        const apps = getApplications().filter(a => a.candidateCpf === cand.cpf || a.candidateCpf === cand.id);
        const allVacancies = getVacancies();
        setVacancies(allVacancies.filter(v => v.status === 'Aberta'));

        const enrichedProcesses = apps.map(app => ({
          application: app,
          vacancy: allVacancies.find(v => v.id === app.vacancyId)
        }));
        setProcesses(enrichedProcesses);
      }
    };

    loadCandidateDetails();
    window.addEventListener('inova_db_updated', loadCandidateDetails);
    return () => {
      window.removeEventListener('inova_db_updated', loadCandidateDetails);
    };
  }, [decodedId]);

  const handleSaveEvaluation = () => {
    if (!candidate) return;
    evaluateCandidateResume(candidate.cpf, rating, note);
    setIsEditingEvaluation(false);
    showToast("Avaliação interna atualizada no banco!");
  };

  const handleLinkVacancy = () => {
    if (!candidate || !selectedVacancyId) return;
    
    // Check if already linked
    const alreadyLinked = processes.some(p => p.application.vacancyId === selectedVacancyId);
    if (alreadyLinked) {
      showToast("Este candidato já está inserido neste processo!");
      setIsLinking(false);
      return;
    }

    linkCandidateToVacancy(candidate.cpf, selectedVacancyId);
    setSelectedVacancyId('');
    setIsLinking(false);
    showToast("Candidato vinculado à vaga com sucesso!");
  };

  const handleUnlink = (vacId: string) => {
    if (!candidate) return;
    removeApplication(candidate.cpf, vacId);
    showToast("Candidato desvinculado do processo.");
  };

  const handleUpdateStage = (vacId: string, status: Application['status']) => {
    if (!candidate) return;
    updateApplicationStage(candidate.cpf, vacId, status);
    showToast(`Candidato alterado para estágio: ${status}`);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  if (!candidate) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] gap-3">
        <AlertTriangle className="text-amber-500" size={36} />
        <p className="text-slate-800 font-bold">Currículo não localizado</p>
        <Link href="/backoffice/curriculos" className="text-blue-600 hover:underline text-sm font-semibold">
           Voltar para pesquisa
        </Link>
      </div>
    );
  }

  // Calculate initials etc
  const initials = candidate.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-12 relative animate-fade-in">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm border border-slate-800 flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></div>
           {toast}
        </div>
      )}

      {/* Header Operational Actions */}
      <div className="shrink-0 flex items-center justify-between border-b border-slate-200 pb-4">
         <div className="flex items-center gap-4">
            <Link href="/backoffice/curriculos" className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
               <ChevronLeft size={16} />
            </Link>
            <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-sm bg-slate-100 shrink-0">
               <img 
                 src={`https://i.pravatar.cc/150?u=${encodeURIComponent(candidate.cpf)}`} 
                 alt={`Foto de ${candidate.name}`} 
                 className="w-full h-full object-cover" 
               />
            </div>
            <div>
               <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                  {candidate.name}
                  <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-bold rounded uppercase tracking-wider border ${
                    candidate.status === 'Disponível' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    candidate.status === 'Em Processo' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                    candidate.status === 'Contratado' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                    'bg-slate-50 text-slate-500 border-slate-200'
                  }`}>
                    {candidate.status}
                  </span>
               </h1>
               <p className="text-slate-500 text-xs mt-0.5 font-mono">CPF: {candidate.cpf} • Código de Candidato: CR-00{candidate.id}</p>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-xs"
            >
               <Download size={15} /> Imprimir Currículo
            </button>
            <button 
              onClick={() => setIsLinking(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-xs"
            >
               <LinkIcon size={15} /> Vincular a Vaga
            </button>
         </div>
      </div>

      {isLinking && (
        <div className="bg-slate-55 border border-blue-200 p-5 rounded-xl bg-blue-50/50 flex flex-col md:flex-row gap-4 items-end shadow-sm animate-fade-in-down shrink-0">
          <div className="flex-1 w-full md:w-auto">
             <label className="block text-xs font-bold text-slate-700 mb-1">Selecione uma vaga ativa para vincular este candidato:</label>
             <select 
               value={selectedVacancyId}
               onChange={(e) => setSelectedVacancyId(e.target.value)}
               className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-blue-600"
             >
                <option value="">-- Selecione uma vaga disponível --</option>
                {vacancies.map(v => (
                  <option key={v.id} value={v.id}>#{v.id} {v.title} ({v.companyName})</option>
                ))}
             </select>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
             <button 
               onClick={handleLinkVacancy}
               disabled={!selectedVacancyId}
               className="flex-1 md:flex-initial px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50"
             >
                Confirmar Vínculo
             </button>
             <button 
               onClick={() => setIsLinking(false)}
               className="flex-1 md:flex-initial px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50"
             >
                Cancelar
             </button>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 items-start">
         {/* Main Curriculum Content */}
         <div className="flex-1 w-full space-y-6">
            
            {/* Quick Overview Panel */}
            <div className="bg-slate-900 rounded-xl p-6 text-white shadow-sm flex flex-wrap gap-x-12 gap-y-6">
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-2 border-slate-700">
                     <img src={`https://i.pravatar.cc/150?u=${encodeURIComponent(candidate.cpf)}`} alt={candidate.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider mb-1">Perfil</p>
                     <p className="font-semibold text-lg leading-tight">{candidate.age} anos</p>
                     <p className="text-xs text-slate-300 mt-0.5">{candidate.gender} • {candidate.maritalStatus || 'Solteiro(a)'}</p>
                     <p className="text-[10px] text-slate-400 mt-0.5">RG: {candidate.rg || 'Não informado'} | CNH: {candidate.cnh || 'Não'}</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0"><MapPin size={24} className="text-emerald-300" /></div>
                  <div>
                     <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider mb-1">Localização</p>
                     <p className="font-semibold text-lg leading-tight">{candidate.city}, {candidate.state}</p>
                     <p className="text-xs text-slate-300 mt-0.5">{candidate.neighborhood || 'N/A'} • CEP {candidate.cep}</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0"><Mail size={24} className="text-amber-300" /></div>
                  <div>
                     <p className="text-[10px] text-amber-300 font-bold uppercase tracking-wider mb-1">Contatos</p>
                     <p className="font-semibold text-md leading-tight">{candidate.email}</p>
                     <p className="text-xs text-slate-300 mt-0.5">{candidate.phone} {candidate.whatsapp ? <span className="text-[9px] bg-white/20 px-1 py-0.5 rounded ml-1 font-bold">WPP {candidate.whatsapp}</span> : ''}</p>
                  </div>
               </div>
            </div>

            {/* Resume detail block */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2"><Target size={18} className="text-slate-400" /> Perfil e Objetivos</h3>
               </div>
               <div className="p-6">
                  <p className="text-slate-700 text-sm leading-relaxed">
                     {candidate.objective || "Estudante motivado em busca de novos encaminhamentos operacionais."}
                  </p>
               </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2"><GraduationCap size={18} className="text-slate-400" /> Formação Acadêmica</h3>
               </div>
               <div className="p-6">
                  <div className="space-y-4">
                     {candidate.education && candidate.education.length > 0 ? (
                       candidate.education.map((edu, index) => (
                         <div key={index} className="flex gap-4">
                            <div className="w-1.5 bg-blue-600 rounded-full shrink-0"></div>
                            <div>
                               <div className="flex items-center gap-2">
                                  <h4 className="font-bold text-slate-900 text-base">{edu.level} {edu.name ? `- ${edu.name}` : ''}</h4>
                                  <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded text-[9px] font-bold uppercase">{edu.status}</span>
                               </div>
                               <p className="text-slate-600 text-sm mt-0.5 font-medium">{edu.institution}</p>
                               <p className="text-slate-500 text-xs mt-1">Conclusão ou previsão: {edu.conclusion || 'N/A'} • Semestre/Série: {edu.period || 'N/A'}</p>
                               <p className="text-slate-400 text-xs mt-0.5">Turno: {edu.shift || 'Integral'} | Modalidade: {edu.modality || 'Presencial'}</p>
                            </div>
                         </div>
                       ))
                     ) : (
                       <p className="text-sm text-slate-400 italic">Nenhuma formação registrada.</p>
                     )}
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                  <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                     <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2"><BookOpen size={18} className="text-slate-400" /> Competências e Idiomas</h3>
                  </div>
                  <div className="p-6 space-y-4 flex-1">
                      <div>
                         <h4 className="font-bold text-slate-850 text-xs text-slate-400 uppercase tracking-wider mb-2">Idiomas</h4>
                         {candidate.languages && candidate.languages.length > 0 ? (
                           <div className="flex flex-wrap gap-1.5">
                              {candidate.languages.map((l, i) => (
                                <span key={i} className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-700 font-semibold">{l}</span>
                              ))}
                           </div>
                         ) : (
                           <span className="text-slate-400 text-xs italic">Nenhum cadastrado</span>
                         )}
                      </div>
                      <hr className="border-slate-100" />
                      <div>
                         <h4 className="font-bold text-slate-850 text-xs text-slate-400 uppercase tracking-wider mb-2">Cursos Inseridos</h4>
                         {candidate.courses && candidate.courses.length > 0 ? (
                           <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1">
                              {candidate.courses.map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                           </ul>
                         ) : (
                           <span className="text-slate-400 text-xs italic">Nenhum curso complementar</span>
                         )}
                      </div>
                  </div>
               </div>

               <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                  <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                     <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2"><Briefcase size={18} className="text-slate-400" /> Experiência Profissional</h3>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-center text-slate-650 text-sm">
                     {candidate.experiences && candidate.experiences.length > 0 ? (
                       <div className="space-y-4 w-full">
                          {candidate.experiences.map((exp, i) => (
                            <div key={i} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                               <h5 className="font-bold text-slate-850">{exp.role} {exp.area ? `(Área: ${exp.area})` : ''}</h5>
                               <p className="text-slate-500 text-xs mt-0.5 font-semibold">{exp.company}</p>
                               <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold inline-block mt-1">
                                 {exp.current ? `Até o momento (Início: ${exp.startDate || exp.duration || 'N/A'})` : `${exp.startDate || exp.duration} a ${exp.endDate || 'N/A'}`}
                               </span>
                               {exp.description && (
                                 <p className="text-xs text-slate-500 mt-2 italic leading-relaxed">&quot;{exp.description}&quot;</p>
                               )}
                            </div>
                          ))}
                       </div>
                     ) : (
                       <div className="text-center py-4">
                          <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mb-2 mx-auto">
                             <Briefcase size={20} className="text-slate-350" />
                          </div>
                          <p className="text-xs font-bold text-slate-800">Sem experiências formais catalogadas.</p>
                          <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto">Foco no programa de primeiro emprego / menor e jovem aprendiz.</p>
                       </div>
                     )}
                  </div>
               </div>
            </div>

         </div>

         {/* Sidebar Operational Panel */}
         <div className="w-full lg:w-80 shrink-0 space-y-6">
            
            {/* Avaliação Interna */}
            <div className="bg-amber-50 rounded-xl shadow-sm border border-amber-200 overflow-hidden">
                <div className="px-5 py-3 border-b border-amber-200 bg-amber-100/70 flex items-center justify-between">
                   <h3 className="font-bold text-amber-900 text-sm flex items-center gap-2"><Star size={16} /> Avaliação Interna</h3>
                   <button 
                     onClick={() => setIsEditingEvaluation(!isEditingEvaluation)}
                     className="text-amber-700 hover:text-amber-900 font-bold text-xs underline"
                   >
                      {isEditingEvaluation ? 'Ver Notas' : 'Alterar'}
                   </button>
                </div>
                <div className="p-5">
                   {isEditingEvaluation ? (
                      <div className="space-y-3">
                         <div>
                            <label className="block text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-1">Rating de Atendimento (1-5)</label>
                            <div className="flex gap-2">
                               {[1, 2, 3, 4, 5].map(s => (
                                 <button 
                                   key={s} 
                                   onClick={() => setRating(s)}
                                   className="focus:outline-none focus:scale-110 transition-transform"
                                 >
                                    <Star size={24} className={`${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                                 </button>
                               ))}
                            </div>
                         </div>
                         <div>
                            <label className="block text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-1">Notas e Aspectos Técnicos</label>
                            <textarea 
                              rows={4}
                              value={note}
                              onChange={(e) => setNote(e.target.value)}
                              placeholder="Digite observações sobre o comportamento, entrevistas e potencial de colocação..."
                              className="w-full p-2.5 text-xs bg-white border border-amber-300 rounded outline-none resize-none focus:ring-1 focus:ring-amber-500 text-amber-900"
                            />
                         </div>
                         <button 
                           onClick={handleSaveEvaluation}
                           className="w-full py-1.5 bg-amber-600 text-white font-bold text-xs rounded hover:bg-amber-700"
                         >
                            Gravar Notas
                         </button>
                      </div>
                   ) : (
                      <>
                         <div className="flex gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} size={18} className={`${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                            ))}
                         </div>
                         <p className="text-xs text-amber-900 font-medium leading-relaxed italic border-l-2 border-amber-300 pl-3">
                            {candidate.internalNote ? `"${candidate.internalNote}"` : "Candidato aguardando primeira análise de competências."}
                         </p>
                         {candidate.evaluator && (
                           <p className="text-[9px] text-amber-700 uppercase font-black mt-3 text-right">Avaliado por: {candidate.evaluator} ({candidate.evaluationDate})</p>
                         )}
                      </>
                   )}
                </div>
            </div>

            {/* Vínculos de Vagas */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
               <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Processos e Vínculos ({processes.length})</h3>
                  <button onClick={() => setIsLinking(true)} className="text-blue-600 text-xs font-bold hover:underline">+ Unir</button>
               </div>
               <div className="p-3 space-y-2">
                  {processes.length > 0 ? (
                     processes.map((proc, idx) => {
                       const v = proc.vacancy;
                       if (!v) return null;
                       return (
                          <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg group text-xs">
                             <div className="flex justify-between items-start mb-1.5">
                                <Link href={`/backoffice/vagas/${v.id}`} className="font-bold text-blue-600 hover:underline">Vaga #{v.id} - {v.title}</Link>
                                <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-blue-100 text-blue-800 border border-blue-200">
                                   {proc.application.status}
                                </span>
                             </div>
                             <p className="text-slate-600 text-[11px] truncate">{v.companyName}</p>
                             
                             {/* Change application workflow stage */}
                             <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between gap-1">
                                <div className="flex gap-1.5">
                                   <button 
                                     onClick={() => handleUpdateStage(v.id, 'Contratado')}
                                     className="text-emerald-600 font-black hover:underline uppercase text-[9px] flex items-center gap-0.5"
                                     title="Contratar na empresa"
                                   >
                                      <CheckCircle size={10}/> Contratar
                                   </button>
                                   <span className="text-slate-300">|</span>
                                   <button 
                                     onClick={() => handleUpdateStage(v.id, 'Vinculado')}
                                     className="text-indigo-600 font-black hover:underline uppercase text-[9px] flex items-center gap-0.5"
                                     title="Vincular TCE"
                                   >
                                      Emitir TCE
                                   </button>
                                </div>
                                <button 
                                  onClick={() => handleUnlink(v.id)}
                                  className="text-red-500 font-bold hover:underline hover:text-red-700 text-[9px]"
                                  title="Remover vaga"
                                >
                                   Desunir
                                </button>
                             </div>
                          </div>
                       );
                     })
                  ) : (
                     <p className="text-xs text-slate-400 italic text-center py-4">Este candidato não possui propostas ou processos cadastrados.</p>
                  )}
               </div>
            </div>

            {/* Registro Operacional */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
               <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">Histórico Operacional</h3>
               <div className="space-y-4">
                  <div className="flex gap-3 text-xs">
                     <div className="mt-0.5 shrink-0"><CheckCircle2 size={13} className="text-emerald-500" /></div>
                     <div>
                        <p className="font-semibold text-slate-800">Currículo aprovado na triagem básica</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Automático • {candidate.evaluationDate || '26/05/2026'}</p>
                     </div>
                  </div>
                  <div className="flex gap-3 text-xs">
                     <div className="mt-0.5 shrink-0"><FileText size={13} className="text-sky-500" /></div>
                     <div>
                        <p className="font-semibold text-slate-800">Dados cadastrados via portal único</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Sincronizado • {candidate.name}</p>
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
