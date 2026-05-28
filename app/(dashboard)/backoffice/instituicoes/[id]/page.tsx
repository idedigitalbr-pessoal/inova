"use client";

import { ChevronLeft, GraduationCap, Users, AlertCircle, Save, X, FileText, CheckCircle, MapPin, Building, Activity, TrendingUp, BookOpen, LineChart, PieChart } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState, useMemo } from 'react';
import { getInstitutionById, Institution, updateInstitutionStatus, getCandidates } from '@/lib/db';
import { useParams, useRouter } from "next/navigation";

export default function DetalheInstituicaoPage() {
  const params = useParams();
  const router = useRouter();
  const idStr = String(params?.id || '');

  const [institution, setInstitution] = useState<Institution | null>(null);
  const [linkedCandidates, setLinkedCandidates] = useState<any[]>([]);
  const [candidatesCount, setCandidatesCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loadData = () => {
      const inst = getInstitutionById(idStr);
      if (inst) {
         setInstitution(inst);
         const cands = getCandidates();
         const linked = cands.filter(c => c.education?.some(edu => edu.institutionId === idStr || edu.institution === inst.name));
         setLinkedCandidates(linked);
         setCandidatesCount(linked.length);
      }
    };

    setTimeout(loadData, 0);
    window.addEventListener('inova_db_updated', loadData);
    return () => window.removeEventListener('inova_db_updated', loadData);
  }, [idStr]);

  if (!institution) return <div className="p-8 text-center text-slate-500 font-bold flex items-center justify-center">Carregando detalhes...</div>;

  const handleStatusChange = (newStatus: 'Ativo' | 'Pendente') => {
      updateInstitutionStatus(institution.id, newStatus);
      setToast(`Status alterado para ${newStatus}`);
      setTimeout(() => setToast(null), 3000);
  };

  // Mock indicators specific for the institution page
  const approvedContracts = Math.floor(candidatesCount * 0.7);
  const totalCourses = institution.courses.length;

  return (
    <div className="flex flex-col w-full relative pb-10">
      {toast && (
        <div className="absolute top-0 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-5">
          <CheckCircle size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Header Container */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6 relative overflow-hidden flex flex-col md:flex-row md:items-start justify-between gap-6">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-60 pointer-events-none"></div>
         
         <div className="flex items-center gap-4">
            <Link href="/backoffice/instituicoes" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-sm">
               <ChevronLeft size={20} />
            </Link>
            <div className="flex items-center gap-4">
               <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(institution.name)}&background=random&color=fff&size=128`} alt={`Logo ${institution.name}`} className="w-14 h-14 rounded-xl shadow-xs border border-slate-200 object-cover bg-white" />
               <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-1 flex items-center gap-3">
                     {institution.name}
                     {institution.status === 'Ativo' ? (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-200 align-middle">Ativa</span>
                     ) : (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200 align-middle">Pendente</span>
                     )}
                  </h1>
                  <p className="text-slate-500 text-sm font-mono mt-1">CNPJ: {institution.cnpj}</p>
               </div>
            </div>
         </div>
         
         <div className="flex items-center gap-3 shrink-0">
            {institution.status === 'Ativo' ? (
               <button onClick={() => handleStatusChange('Pendente')} className="px-4 py-2 bg-white border border-red-200 text-red-600 font-bold text-xs rounded-lg hover:bg-red-50 transition-colors shadow-sm flex items-center gap-2">
                  <X size={14} /> Suspender Parceria
               </button>
            ) : (
               <button onClick={() => handleStatusChange('Ativo')} className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg hover:bg-emerald-700 transition-colors shadow-sm flex items-center gap-2">
                  <CheckCircle size={14} /> Aprovar Instituição
               </button>
            )}
         </div>
      </div>

      {institution.status === 'Pendente' && (
         <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3 shadow-sm animate-in fade-in">
            <AlertCircle size={24} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
               <h4 className="text-sm font-bold text-amber-800 mb-1">Instituição em Processo de Avaliação</h4>
               <p className="text-xs text-amber-700">O cadastro desta instituição de ensino está pendente. Verifique os dados com a secretaria escolar e os cursos de interesse. Caso esteja tudo correto, libere a parceria clicando em &quot;Aprovar Instituição&quot;.</p>
            </div>
         </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
         {/* Left Column: Data */}
         <div className="flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
               <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                  <MapPin size={16} className="text-blue-600" /> Localização
               </h3>
               <div className="space-y-3">
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Cidade/UF</p>
                     <p className="font-medium text-slate-800 text-sm">{institution.city}, {institution.state}</p>
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Identificador de Sistema</p>
                     <p className="font-mono text-slate-800 text-sm">{institution.id}</p>
                  </div>
               </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
               <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                  <GraduationCap size={16} className="text-blue-600" /> Contato Escolar
               </h3>
               <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                  <p className="font-bold text-slate-900 text-sm">{institution.representative}</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5 mb-2">Representante Titular</p>
               </div>
            </div>
         </div>

         {/* Right Column: Performance and Stats */}
         <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
               <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                  <LineChart size={180} />
               </div>
               <h3 className="font-bold text-white text-sm flex items-center gap-2 mb-6 relative z-10">
                  <Activity size={16} className="text-emerald-400" /> Desempenho e Indicadores
               </h3>
               
               <div className="grid grid-cols-3 gap-6 relative z-10">
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Candidatos Cadastrados</p>
                     <p className="text-4xl font-black text-white">{candidatesCount}</p>
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Contratos Aprovados</p>
                     <p className="text-4xl font-black text-white">{approvedContracts}</p>
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Cursos</p>
                     <p className="text-4xl font-black text-emerald-400">{totalCourses}</p>
                  </div>
               </div>
            </div>

            {/* Courses list */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col flex-1">
               <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                     <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                        <BookOpen size={16} className="text-blue-600" /> Cursos Oferecidos
                     </h3>
                     <p className="text-xs text-slate-500 mt-0.5">Grade curricular vinculada para estágio</p>
                  </div>
               </div>
               <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                     {institution.courses.map((course, idx) => (
                        <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                           {course}
                        </span>
                     ))}
                     {institution.courses.length === 0 && (
                        <p className="text-sm text-slate-500 italic">Nenhum curso cadastrado.</p>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </div>
      
      {/* Visual Graphical Progress Component Request */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6 mb-6">
         <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 mb-4"><PieChart size={20} className="text-purple-600" /> Relatórios de Convergência</h3>
         <p className="text-sm text-slate-500 mb-6">Percentual estimado de conversão entre alunos matriculados ativos e contratações validadas pelo INOVA.</p>

         <div className="h-16 w-full bg-slate-100 rounded-xl flex overflow-hidden border border-slate-200 relative mb-4">
            <div className="h-full bg-blue-600 flex items-center px-4" style={{ width: `${Math.max((approvedContracts / (candidatesCount || 1)) * 100, 15)}%` }}>
               <span className="text-white font-black text-sm whitespace-nowrap">Empregados</span>
            </div>
            <div className="h-full bg-slate-300 flex items-center px-4 flex-1">
               <span className="text-slate-600 font-bold text-sm whitespace-nowrap">Buscando Oportunidades</span>
            </div>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 border-t border-slate-100 pt-6">
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
               <div className="text-xl font-black text-slate-800">{Math.floor(candidatesCount * 0.45)}</div>
               <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Primeiro Emprego</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
               <div className="text-xl font-black text-slate-800">{Math.floor(candidatesCount * 0.55)}</div>
               <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Estágio Remunerado</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
               <div className="text-xl font-black text-emerald-600">+12%</div>
               <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Crescimento M/M</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
               <div className="text-xl font-black text-slate-800">{Math.min(98, candidatesCount + 44)}%</div>
               <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Taxa de Atualização Curricular</div>
            </div>
         </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mb-6">
         <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div>
               <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <Users size={18} className="text-blue-600" /> Estudantes Vinculados ({candidatesCount})
               </h3>
               <p className="text-xs text-slate-500 mt-1">Alunos da instituição com currículo ativo na plataforma</p>
            </div>
         </div>
         <div className="divide-y divide-slate-100">
            {linkedCandidates.length === 0 ? (
               <div className="text-center p-8 text-slate-500 text-sm italic">
                  Nenhum estudante vinculado no momento.
               </div>
            ) : (
               linkedCandidates.map(c => (
                  <div key={c.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                           {c.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                           <p className="font-bold text-slate-800 text-sm">{c.name}</p>
                           <p className="text-xs text-slate-500 mt-0.5">{c.education?.find((e: any) => e.institutionId === institution.id || e.institution === institution.name)?.level || c.objective.substring(0, 50) + "..."}</p>
                        </div>
                     </div>
                     <Link href={`/backoffice/curriculos/${c.id}`} className="px-4 py-2 border border-slate-200 bg-white rounded-lg text-xs font-bold text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-sm">
                        Ver Currículo
                     </Link>
                  </div>
               ))
            )}
         </div>
      </div>
    </div>
  );
}
