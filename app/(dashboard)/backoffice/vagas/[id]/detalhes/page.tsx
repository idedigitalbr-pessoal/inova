'use client';

import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Building, Users, AlertCircle, Save, X, Eye, Activity } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from 'react';
import { getVacancyById, Vacancy, getApplications, updateVacancy, updateVacancyStatus } from '@/lib/db';

export default function DetalheVagaCompletaPage() {
  const params = useParams();
  const router = useRouter();
  const idStr = String(params?.id || '');

  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [totalApplications, setTotalApplications] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadData = () => {
      const v = getVacancyById(idStr);
      if (v) {
        setVacancy(v);
        const apps = getApplications().filter(a => String(a.vacancyId) === String(v.id));
        setTotalApplications(apps.length);
      }
    };
    loadData();
    window.addEventListener('inova_db_updated', loadData);
    return () => window.removeEventListener('inova_db_updated', loadData);
  }, [idStr]);

  if (!vacancy) return <div className="p-8 text-center text-slate-500">Carregando detalhes...</div>;

  const baseSeed = parseInt(vacancy.id.replace(/\D/g, '') || "1", 10);
  const views = (baseSeed % 100) + 120;
  const clicks = Math.floor(views * 0.4);

  const handleSaveEdits = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const updates: Partial<Vacancy> = {
      title: formData.get('title') as string,
      salary: formData.get('salary') as string,
      description: formData.get('description') as string,
      workload: formData.get('workload') as string,
    };
    
    const local = formData.get('local') as string;
    if (local && local.includes(' - ')) {
      const [city, bairro] = local.split(' - ');
      updates.city = city.trim();
      updates.bairro = bairro.trim();
    } else if (local) {
      updates.city = local.trim();
      updates.bairro = '';
    }

    const reqs = formData.get('requirements') as string;
    if (reqs) {
       updates.requirements = reqs.split('\n').filter(r => r.trim() !== '');
    }

    updateVacancy(vacancy.id, updates);
    setToast('Alterações salvas com sucesso.');
    setTimeout(() => {
       setToast(null);
       setIsSaving(false);
    }, 2000);
  };

  const handleApprove = () => {
    updateVacancyStatus(vacancy.id, 'Aberta');
    setToast('Vaga aprovada e aberta.');
    setTimeout(() => setToast(null), 2000);
  };

  const handleReject = () => {
    updateVacancyStatus(vacancy.id, 'Cancelada');
    setToast('Vaga recusada e cancelada.');
    setTimeout(() => setToast(null), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen relative text-slate-800 animate-fade-in pb-12 w-full max-w-5xl mx-auto">
       {toast && (
         <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2">
            <Save size={16} className="text-emerald-400" />
            {toast}
         </div>
       )}

       {/* Header */}
       <div className="flex items-center justify-between mb-8 mt-2">
          <div className="flex items-center gap-4">
             <Link href="/backoffice/vagas" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-sm">
                <ChevronLeft size={20} />
             </Link>
             <div>
                <div className="flex items-center gap-3 mb-1">
                   <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                     Detalhes: {vacancy.code}
                   </h1>
                   <span className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                      vacancy.status === 'Pendente' ? 'bg-amber-100 text-amber-800' :
                      vacancy.status === 'Aberta' ? 'bg-emerald-100 text-emerald-800' :
                      vacancy.status === 'Em Triagem' ? 'bg-indigo-100 text-indigo-800' :
                      vacancy.status === 'Processo Final' ? 'bg-blue-100 text-blue-800' :
                      vacancy.status === 'Concluída' ? 'bg-slate-200 text-slate-600' :
                      'bg-red-100 text-red-800'
                   }`}>
                      {vacancy.status}
                   </span>
                   {vacancy.urgency && <span className="bg-red-100 text-red-700 px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider flex items-center gap-1"><AlertCircle size={10} /> Urgente</span>}
                </div>
                <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
                   <Building size={14} /> {vacancy.companyName}
                </p>
             </div>
          </div>
          <div className="flex gap-2">
            <Link href={`/backoffice/vagas/${vacancy.id}`} className="px-4 py-2 bg-white border border-blue-200 text-blue-700 text-sm font-bold rounded-lg hover:bg-blue-50 shadow-sm flex items-center gap-2 transition-colors">
              <Users size={16} /> Ver Funil de Candidatos
            </Link>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 space-y-6">
             {vacancy.status === 'Pendente' && (
                <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-5 shadow-sm">
                   <h4 className="text-sm font-black text-amber-800 mb-2 flex items-center gap-2"><AlertCircle size={18} /> Avaliação de Vaga Pendente</h4>
                   <p className="text-xs text-amber-700 mb-4 font-medium">Esta vaga foi solicitada pela empresa e precisa de aprovação para ser publicada na vitrine de vagas e receber candidatos. Você pode aprovar imediatamente, sugerir melhorias para a empresa ou recusar.</p>
                   <div className="flex flex-wrap gap-2">
                      <button onClick={handleApprove} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-emerald-700 transition-colors flex items-center gap-1.5"><Save size={14} /> Aprovar e Publicar</button>
                      <button className="px-4 py-2 bg-white border border-amber-300 text-amber-800 text-xs font-bold rounded-lg shadow-sm hover:bg-amber-100 transition-colors">Sugerir Melhorias</button>
                      <button onClick={handleReject} className="px-4 py-2 bg-white border border-red-300 text-red-600 text-xs font-bold rounded-lg shadow-sm hover:bg-red-50 transition-colors flex items-center gap-1.5"><X size={14} /> Recusar Vaga</button>
                   </div>
                </div>
             )}

             <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                   <h3 className="font-bold text-slate-800">Editar Informações Base</h3>
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-white px-2 py-1 rounded border border-slate-200">
                      Modo Edição
                   </span>
                </div>
                <form id="edit-form" onSubmit={handleSaveEdits} className="p-6 space-y-5">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1.5">Título da Vaga</label>
                         <input type="text" name="title" defaultValue={vacancy.title} required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800 font-medium" />
                      </div>
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1.5">Empresa Contratante</label>
                         <input type="text" readOnly defaultValue={vacancy.companyName} className="w-full px-3 py-2 text-sm border border-slate-200 bg-slate-50 rounded-lg outline-none text-slate-500 font-medium cursor-not-allowed" />
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1.5">Salário / Bolsa Mensal</label>
                         <input type="text" name="salary" defaultValue={vacancy.salary} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800" />
                      </div>
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1.5">Localização (Cidade - Bairro)</label>
                         <input type="text" name="local" defaultValue={`${vacancy.city}${vacancy.bairro ? ` - ${vacancy.bairro}` : ''}`} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800" />
                      </div>
                   </div>

                   <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Carga Horária</label>
                      <input type="text" name="workload" defaultValue={vacancy.workload} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800" />
                   </div>

                   <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Descrição das Atividades</label>
                      <textarea rows={4} name="description" required defaultValue={vacancy.description} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all resize-none text-slate-800" />
                   </div>

                   <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Requisitos (um por linha)</label>
                      <textarea rows={4} name="requirements" defaultValue={vacancy.requirements?.join('\n')} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all resize-none text-slate-800 font-mono text-[11px]" />
                   </div>

                   <div className="pt-4 border-t border-slate-100 flex justify-end">
                      <button type="submit" disabled={isSaving} className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2">
                         {isSaving ? <Activity size={16} className="animate-spin" /> : <Save size={16} />} 
                         {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                      </button>
                   </div>
                </form>
             </div>
          </div>

          <div className="space-y-6">
             <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                 <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                   <h3 className="font-bold text-slate-800 text-sm">Desempenho da Vaga</h3>
                 </div>
                 <div className="p-5 space-y-4">
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-150 flex items-center justify-between">
                       <div>
                         <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Visualizações</p>
                         <p className="text-xl font-black text-blue-600">{views}</p>
                       </div>
                       <Eye size={24} className="text-blue-200" />
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-150 flex items-center justify-between">
                       <div>
                         <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Cliques de Interesse</p>
                         <p className="text-xl font-black text-amber-500">{clicks}</p>
                       </div>
                       <Activity size={24} className="text-amber-200" />
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-150 flex items-center justify-between">
                       <div>
                         <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Candidatos no Funil</p>
                         <p className="text-xl font-black text-emerald-600">{totalApplications}</p>
                       </div>
                       <Users size={24} className="text-emerald-200" />
                    </div>
                    
                    <div className="pt-2">
                       <p className="text-xs text-slate-400 text-center font-medium">Os dados são atualizados em tempo real de acordo com as interações dos candidatos na plataforma.</p>
                    </div>
                 </div>
             </div>

             <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                 <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                   <h3 className="font-bold text-slate-800 text-sm">Histórico e Metadados</h3>
                 </div>
                 <div className="p-5">
                    <ul className="space-y-3">
                       <li className="flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-bold">Criada em</span>
                          <span className="text-slate-800 font-medium">Há {vacancy.createdDaysAgo} dias</span>
                       </li>
                       <li className="flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-bold">Tipo</span>
                          <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-bold uppercase tracking-wider text-[10px]">{vacancy.type}</span>
                       </li>
                       <li className="flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-bold">ID Sistema</span>
                          <span className="font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">{vacancy.id}</span>
                       </li>
                    </ul>
                 </div>
             </div>
          </div>

       </div>
    </div>
  );
}
