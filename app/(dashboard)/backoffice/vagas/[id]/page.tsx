'use client';

import { useParams } from 'next/navigation';
import { Briefcase, MapPin, Building, Calendar, Users, ChevronLeft, Plus, AlertCircle, RefreshCw, Star, Trash2, ArrowRight, CheckCircle2, TrendingUp, BarChart3, Activity } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState, useMemo } from 'react';
import { getVacancyById, Vacancy, getApplications, getCandidates, Candidate, linkCandidateToVacancy, updateApplicationStage, removeApplication, Application } from '@/lib/db';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

interface RichApplication {
  application: Application;
  candidate?: Candidate;
}

export default function DetalheVagaBackoffice() {
  const params = useParams();
  const idStr = String(params?.id || '842');

  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [candidatesList, setCandidatesList] = useState<Candidate[]>([]);
  const [funnelApps, setFunnelApps] = useState<RichApplication[]>([]);
  
  const [selectedCandidateCpf, setSelectedCandidateCpf] = useState('');
  const [isLinking, setIsLinking] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loadFunnel = () => {
      const v = getVacancyById(idStr);
      if (v) {
        setVacancy(v);

        // Load all applications for this vacancy
        const allApplications = getApplications().filter(a => String(a.vacancyId) === String(v.id));
        const allCandidates = getCandidates();

        const enriched = allApplications.map(app => ({
          application: app,
          candidate: allCandidates.find(c => c.cpf === app.candidateCpf || c.id === app.candidateCpf)
        }));

        setFunnelApps(enriched);

        // Load candidates who are NOT already in this vacancy funnel
        const existingCpfs = allApplications.map(a => a.candidateCpf);
        setCandidatesList(allCandidates.filter(c => !existingCpfs.includes(c.cpf)));
      }
    };

    loadFunnel();
    window.addEventListener('inova_db_updated', loadFunnel);
    return () => {
       window.removeEventListener('inova_db_updated', loadFunnel);
    };
  }, [idStr]);

  const handleLinkCandidate = () => {
    if (!vacancy || !selectedCandidateCpf) return;
    linkCandidateToVacancy(selectedCandidateCpf, vacancy.id, 'Inscrito');
    setSelectedCandidateCpf('');
    setIsLinking(false);
    showNotice("Novo candidato vinculado ao processo inicial!");
  };

  const handleUpdateStage = (cpf: string, stage: Application['status']) => {
    if (!vacancy) return;
    updateApplicationStage(cpf, vacancy.id, stage);
    showNotice(`Candidato atualizado para: ${stage}`);
  };

  const handleRemoveCandidate = (cpf: string) => {
    if (!vacancy) return;
    removeApplication(cpf, vacancy.id);
    showNotice("Candidato removido do processo.");
  };

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3550);
  };

  // Filter funnel candidates into visual stages
  const inscritos = funnelApps.filter(fa => fa.application.status === 'Inscrito');
  const triagem = funnelApps.filter(fa => fa.application.status === 'Em Triagem' || fa.application.status === 'Pré-selecionado');
  const finalistas = funnelApps.filter(fa => fa.application.status === 'Encaminhado' || fa.application.status === 'Vinculado' || fa.application.status === 'Pré-selecionado');
  const contratados = funnelApps.filter(fa => fa.application.status === 'Contratado');

  // Analytics
  const analytics = useMemo(() => {
     // Mock performance data mapped specifically to this ID
     const baseSeed = parseInt(idStr.replace(/\D/g, '') || "1", 10);
     
     const historicoTrafego = [
        { name: '15/Mai', views: (baseSeed % 100) + 40, clicks: (baseSeed % 50) + 10 },
        { name: '18/Mai', views: (baseSeed % 120) + 60, clicks: (baseSeed % 70) + 15 },
        { name: '21/Mai', views: (baseSeed % 150) + 90, clicks: (baseSeed % 80) + 25 },
        { name: 'Hoje', views: (baseSeed % 180) + 40, clicks: (baseSeed % 90) + 45 },
     ];

     const totalViews = historicoTrafego.reduce((acc, obj) => acc + obj.views, 0);
     const totalClicks = historicoTrafego.reduce((acc, obj) => acc + obj.clicks, 0);
     
     const funnelMetrics = [
        { name: 'Escopo', q: funnelApps.length, fill: '#64748b' },
        { name: 'Triagem', q: triagem.length + finalistas.length + contratados.length, fill: '#6366f1' },
        { name: 'Eleitos', q: finalistas.length + contratados.length, fill: '#f59e0b' },
        { name: 'Fechados', q: contratados.length, fill: '#10b981' },
     ];

     return { historicoTrafego, totalViews, totalClicks, funnelMetrics };
  }, [idStr, funnelApps, triagem, finalistas, contratados]);

  if (!vacancy) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] gap-3">
        <AlertCircle className="text-amber-500" size={36} />
        <h3 className="text-slate-800 font-bold">Vaga operacional não encontrada</h3>
        <Link href="/backoffice/vagas" className="text-blue-600 hover:underline text-sm font-semibold">
           Voltar para painel de vagas
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-12 relative animate-fade-in text-slate-800">
       
       {toast && (
         <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white px-5 py-3 rounded-xl shadow-2xl font-bold text-sm flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-400" />
            {toast}
         </div>
       )}

       {/* SubHeader context */}
       <div className="shrink-0 flex items-center justify-between border-b border-slate-200 pb-4">
         <div className="flex items-center gap-4">
            <Link href="/backoffice/vagas" className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
               <ChevronLeft size={16} />
            </Link>
            <div>
               <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                  Funil da Vaga #{vacancy.id}
                  <span className={`inline-flex items-center px-2 py-0.5 text-xs font-bold rounded uppercase tracking-wider border ${
                     vacancy.status === 'Aberta' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                     'bg-slate-50 text-slate-500 border-slate-200'
                  }`}>
                    {vacancy.status}
                  </span>
               </h1>
               <p className="text-slate-500 text-xs mt-0.5">{vacancy.title} • {vacancy.companyName}</p>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsLinking(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-xs"
            >
               <Plus size={15} /> Vincular Candidato Manual
            </button>
         </div>
       </div>

       {isLinking && (
         <div className="bg-slate-55 border border-blue-200 p-5 rounded-xl bg-blue-50/50 flex flex-col md:flex-row gap-4 items-end shadow-sm animate-fade-in shrink-0">
           <div className="flex-1 w-full">
              <label className="block text-xs font-bold text-slate-700 mb-1">Selecione um candidato para inserir no funil inicial:</label>
              <select 
                value={selectedCandidateCpf}
                onChange={(e) => setSelectedCandidateCpf(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg outline-none"
              >
                 <option value="">-- Selecione um candidato compatível --</option>
                 {candidatesList.map(c => (
                   <option key={c.id} value={c.cpf}>{c.name} ({c.type === 'estagio' ? 'Estágio' : 'Aprendiz'})</option>
                 ))}
              </select>
           </div>
           <div className="flex gap-2 w-full md:w-auto shrink-0">
              <button 
                onClick={handleLinkCandidate}
                disabled={!selectedCandidateCpf}
                className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                 Confirmar Vínculo
              </button>
              <button 
                onClick={() => setIsLinking(false)}
                className="flex-1 px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50"
              >
                 Cancelar
              </button>
           </div>
         </div>
       )}

       {/* Analytics Panel for the Vacancy */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0">
          <div className="col-span-1 grid grid-cols-2 gap-4">
             <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Engajamento / Acessos</p>
                <div className="flex items-end gap-3">
                   <h4 className="text-3xl font-black text-slate-800 leading-none">{analytics.totalViews}</h4>
                   <span className="flex items-center text-[10px] text-emerald-600 font-bold tracking-wider mb-1">
                     <TrendingUp size={12} className="mr-0.5" /> VIEWS
                   </span>
                </div>
             </div>
             <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Interesse Real</p>
                <div className="flex items-end gap-3">
                   <h4 className="text-3xl font-black text-slate-800 leading-none">{analytics.totalClicks}</h4>
                   <span className="flex items-center text-[10px] text-blue-600 font-bold tracking-wider mb-1">
                     <Users size={12} className="mr-0.5" /> CLIQUES
                   </span>
                </div>
             </div>
             <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm col-span-2">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-4">Métricas do Funil Local</h3>
                <div className="h-[90px]">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.funnelMetrics} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
                         <XAxis type="number" hide />
                         <YAxis dataKey="name" type="category" fontSize={9} fontWeight={600} width={60} axisLine={false} tickLine={false} />
                         <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '10px', padding: '4px' }} />
                         <Bar dataKey="q" radius={[0, 4, 4, 0]} maxBarSize={12} />
                      </BarChart>
                   </ResponsiveContainer>
                </div>
             </div>
          </div>
          <div className="col-span-1 md:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
             <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Activity size={14} className="text-blue-600" /> Histórico de Performance
             </h3>
             <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={analytics.historicoTrafego} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} />
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                      <Line type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} name="Visualizações" />
                      <Line type="monotone" dataKey="clicks" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} name="Cliques" />
                      <Legend iconType="plainline" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                   </LineChart>
                </ResponsiveContainer>
             </div>
          </div>
       </div>

       {/* Funnel Pipeline Columns Layout */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-1 items-start">
          
          {/* Col 1: Inscritos/Candidatados */}
          <div className="bg-slate-100 rounded-xl p-4 border border-slate-200 flex flex-col max-h-[80vh]">
             <div className="flex items-center justify-between mb-3 shrink-0">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Inscritos ({inscritos.length})</span>
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
             </div>
             
             <div className="space-y-3 overflow-y-auto pr-1 flex-1 min-h-[250px]">
                {inscritos.length > 0 ? (
                  inscritos.map(fa => (
                    <CandidateCard key={fa.application.candidateCpf} fa={fa} onMove={(nxt) => handleUpdateStage(fa.application.candidateCpf, nxt)} currentStage="Inscritos" onRemove={() => handleRemoveCandidate(fa.application.candidateCpf)} />
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-8">Nenhum candidato nesta fase.</p>
                )}
             </div>
          </div>

          {/* Col 2: Em Triagem / Contatados */}
          <div className="bg-slate-100 rounded-xl p-4 border border-slate-200 flex flex-col max-h-[80vh]">
             <div className="flex items-center justify-between mb-3 shrink-0">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Triagem / Contato ({triagem.length})</span>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
             </div>
             
             <div className="space-y-3 overflow-y-auto pr-1 flex-1 min-h-[250px]">
                {triagem.length > 0 ? (
                  triagem.map(fa => (
                    <CandidateCard key={fa.application.candidateCpf} fa={fa} onMove={(nxt) => handleUpdateStage(fa.application.candidateCpf, nxt)} currentStage="Triagem" onRemove={() => handleRemoveCandidate(fa.application.candidateCpf)} />
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-8">Nenhum candidato nesta fase.</p>
                )}
             </div>
          </div>

          {/* Col 3: Encaminhados / TCE */}
          <div className="bg-slate-100 rounded-xl p-4 border border-slate-200 flex flex-col max-h-[80vh]">
             <div className="flex items-center justify-between mb-3 shrink-0">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Encaminhados / TCE ({finalistas.length})</span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
             </div>
             
             <div className="space-y-3 overflow-y-auto pr-1 flex-1 min-h-[250px]">
                {finalistas.length > 0 ? (
                  finalistas.map(fa => (
                    <CandidateCard key={fa.application.candidateCpf} fa={fa} onMove={(nxt) => handleUpdateStage(fa.application.candidateCpf, nxt)} currentStage="Finalistas" onRemove={() => handleRemoveCandidate(fa.application.candidateCpf)} />
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-8">Nenhum candidato nesta fase.</p>
                )}
             </div>
          </div>

          {/* Col 4: Contratados / Fechado */}
          <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100 flex flex-col max-h-[80vh]">
             <div className="flex items-center justify-between mb-3 shrink-0">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider font-extrabold">Contratados ({contratados.length})</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
             </div>
             
             <div className="space-y-3 overflow-y-auto pr-1 flex-1 min-h-[250px]">
                {contratados.length > 0 ? (
                  contratados.map(fa => (
                    <div key={fa.application.candidateCpf} className="bg-white border-2 border-emerald-200 rounded-xl p-4 shadow-xs relative">
                       <h5 className="font-bold text-emerald-800 text-sm">{fa.candidate?.name}</h5>
                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">CPF: {fa.candidate?.cpf}</p>
                       <p className="text-xs text-slate-650 mt-2 font-semibold">Status: Vínculo Concluído!</p>
                       <p className="text-[10px] text-slate-400 mt-1">Contratado em {fa.application.date}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-8">Nenhuma admissão fechada ainda.</p>
                )}
             </div>
          </div>

       </div>

    </div>
  );
}

// Compact Candidate card inside visual columns
function CandidateCard({ 
  fa, 
  onMove, 
  currentStage, 
  onRemove 
}: { 
  fa: RichApplication; 
  onMove: (stage: Application['status']) => void; 
  currentStage: string;
  onRemove: () => void;
}) {
  const cand = fa.candidate;
  if (!cand) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm relative group hover:border-blue-400 transition-colors">
       <div className="flex justify-between items-start gap-2">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 shrink-0">
                <img src={`https://i.pravatar.cc/150?u=${encodeURIComponent(cand.cpf)}`} alt={cand.name} className="w-full h-full object-cover" />
             </div>
             <div>
                <Link href={`/backoffice/curriculos/${cand.cpf}`} className="font-bold text-slate-900 text-sm hover:text-blue-600 hover:underline leading-tight block">
                   {cand.name}
                </Link>
                <p className="text-[9px] text-slate-400 mt-0.5 whitespace-nowrap">{cand.age} anos • {cand.city}, {cand.state}</p>
             </div>
          </div>
          <button 
            onClick={onRemove}
            className="text-slate-400 hover:text-red-600 transition-colors shrink-0 cursor-pointer p-1"
            title="Desvincular candidato"
          >
             <Trash2 size={13} />
          </button>
       </div>
       
       <div className="flex items-center gap-1.5 mt-2.5">
          <div className="flex">
             {[1, 2, 3, 4, 5].map(s => (
               <Star key={s} size={11} className={`${s <= (cand.rating || 0) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
             ))}
          </div>
          <span className="text-[9px] bg-slate-50 text-slate-500 font-bold px-1.5 py-0.5 rounded border border-slate-100 uppercase">
             {cand.type === 'estagio' ? 'Estágio' : 'Aprendiz'}
          </span>
       </div>

       {/* Navigation stages trigger buttons */}
       <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px]">
          <span className="text-slate-400 font-bold uppercase">Mover:</span>
          <div className="flex gap-2">
             {currentStage === 'Inscritos' && (
                <button onClick={() => onMove('Em Triagem')} className="text-blue-600 hover:underline uppercase font-bold flex items-center gap-0.5" title="Mover para Triagem">
                   Triagem <ArrowRight size={10} />
                </button>
             )}
             {currentStage === 'Triagem' && (
                <div className="flex gap-2">
                   <button onClick={() => onMove('Vinculado')} className="text-indigo-600 hover:underline uppercase font-bold text-[9px]">
                      Emitir TCE
                   </button>
                   <button onClick={() => onMove('Contratado')} className="text-emerald-600 hover:underline uppercase font-extrabold text-[9px]">
                      Contratar
                   </button>
                </div>
             )}
             {currentStage === 'Finalistas' && (
                <button onClick={() => onMove('Contratado')} className="text-emerald-600 hover:underline uppercase font-extrabold text-[9px] flex items-center gap-0.5">
                   Confirmar Admissão <ArrowRight size={10} />
                </button>
             )}
          </div>
       </div>
    </div>
  );
}
