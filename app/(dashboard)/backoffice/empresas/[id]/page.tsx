'use client';

import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Building, Users, Activity, MapPin, Mail, Phone, User, CheckCircle, X, ShieldAlert, BarChart3 } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState, useMemo } from 'react';
import { getCompanies, Company, getVacancies, getApplications, updateCompanyStatus } from '@/lib/db';
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip, Bar, Cell } from 'recharts';

export default function DetalheEmpresaPage() {
  const params = useParams();
  const router = useRouter();
  const idStr = String(params?.id || '');

  const [company, setCompany] = useState<Company | null>(null);
  const [vacancies, setVacancies] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loadData = () => {
      const allCompanies = getCompanies();
      const comp = allCompanies.find(c => c.id === idStr);
      if (comp) {
        setCompany(comp);
        setVacancies(getVacancies().filter(v => v.companyId === comp.id));
        setApplications(getApplications());
      }
    };
    loadData();
    window.addEventListener('inova_db_updated', loadData);
    return () => window.removeEventListener('inova_db_updated', loadData);
  }, [idStr]);

  const stats = useMemo(() => {
     let totalViews = 0;
     let totalApplications = 0;
     const activeVacancies = vacancies.filter(v => v.status === 'Aberta').length;

     vacancies.forEach(v => {
        const baseSeed = parseInt(v.id.replace(/\D/g, '') || "1", 10);
        totalViews += (baseSeed % 100) + 120;
        totalApplications += applications.filter(a => String(a.vacancyId) === String(v.id)).length;
     });

     return {
        totalVacancies: vacancies.length,
        activeVacancies,
        totalViews,
        totalApplications
     };
  }, [vacancies, applications]);

  const chartData = useMemo(() => {
     return vacancies.slice(0, 5).map(v => {
        return {
           name: v.code,
           title: v.title,
           candidatos: applications.filter(a => String(a.vacancyId) === String(v.id)).length
        }
     });
  }, [vacancies, applications]);

  if (!company) return <div className="p-8 text-center text-slate-500 font-bold flex items-center justify-center">Carregando detalhes...</div>;

  const handleStatusChange = (newStatus: 'Ativo' | 'Inativo') => {
      updateCompanyStatus(company.id, newStatus);
      setCompany(prev => prev ? { ...prev, status: newStatus } : null);
      setToast(`Empresa atualizada para ${newStatus}`);
      setTimeout(() => setToast(null), 3000);
      window.dispatchEvent(new Event('inova_db_updated'));
  };

  return (
    <div className="flex flex-col h-full w-full relative animate-in fade-in max-w-5xl mx-auto pb-12">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8 mt-2">
         <div className="flex items-center gap-4">
            <Link href="/backoffice/empresas" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-sm">
               <ChevronLeft size={20} />
            </Link>
            <div className="flex items-center gap-4">
               {company.logoUrl ? (
                  <img src={company.logoUrl} alt="Logo" className="w-14 h-14 rounded-xl shadow-xs border border-slate-200 object-cover bg-white" />
               ) : (
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random&color=fff&size=128`} alt={`Logo ${company.name}`} className="w-14 h-14 rounded-xl shadow-xs border border-slate-200 object-cover bg-white" />
               )}
               <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-1 flex items-center gap-3">
                    {company.name}
                    {company.status === 'Ativo' && <span className="bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">Ativa</span>}
                    {company.status === 'Pendente' && <span className="bg-amber-100 text-amber-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">Pendente</span>}
                    {company.status === 'Inativo' && <span className="bg-red-100 text-red-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">Inativa</span>}
                  </h1>
                  <p className="text-sm text-slate-500 font-medium font-mono">{company.cnpj}</p>
               </div>
            </div>
         </div>
         <div className="flex gap-2">
            {company.status === 'Pendente' ? (
               <button onClick={() => handleStatusChange('Ativo')} className="px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700 shadow-sm transition-colors flex items-center gap-2">
                 <CheckCircle size={16} /> Aprovar Cadastro
               </button>
            ) : company.status === 'Ativo' ? (
               <button onClick={() => handleStatusChange('Inativo')} className="px-4 py-2 bg-white border border-red-200 text-red-600 text-sm font-bold rounded-lg hover:bg-red-50 shadow-sm transition-colors flex items-center gap-2">
                 <X size={16} /> Suspender Conta
               </button>
            ) : (
               <button onClick={() => handleStatusChange('Ativo')} className="px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 shadow-sm transition-colors flex items-center gap-2">
                 <CheckCircle size={16} /> Reativar Conta
               </button>
            )}
         </div>
      </div>

      {company.status === 'Pendente' && (
         <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-4">
            <ShieldAlert size={24} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
               <h4 className="text-sm font-bold text-amber-800 mb-1">Empresa em Processo de Validação</h4>
               <p className="text-xs text-amber-700">O cadastro documentacional desta empresa precisa ser validado. Revise os dados de contato e os responsáveis, e caso esteja tudo em conformidade, libere o cadastro clicando em &quot;Aprovar Cadastro&quot;.</p>
            </div>
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="md:col-span-1 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
               <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2"><MapPin size={16} className="text-blue-600"/> Localização</h3>
               </div>
               <div className="p-5 text-sm text-slate-700 space-y-2">
                  <p><span className="font-bold text-slate-500">Cidade/UF:</span> {company.city}, {company.state}</p>
                  <p><span className="font-bold text-slate-500">Bairro:</span> {company.bairro}</p>
               </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
               <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2"><User size={16} className="text-blue-600"/> Contatos</h3>
               </div>
               <div className="p-5 text-sm text-slate-700 space-y-4">
                  <div>
                     <p className="font-bold text-slate-800">{company.representative}</p>
                     <p className="text-[11px] text-slate-500 uppercase font-black tracking-wider mb-1">Representante Legal (RH)</p>
                     <p className="flex items-center gap-1.5 text-slate-600"><Mail size={14} className="text-slate-400"/> {company.email}</p>
                     <p className="flex items-center gap-1.5 text-slate-600 mt-1"><Phone size={14} className="text-slate-400"/> {company.phone}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                     <p className="font-bold text-slate-800">{company.supervisor}</p>
                     <p className="text-[11px] text-slate-500 uppercase font-black tracking-wider mb-1">Supervisor de Estágio / Oportunidades</p>
                  </div>
               </div>
            </div>
         </div>

         <div className="md:col-span-2 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm text-white">
               <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2 mb-6"><Activity size={16} className="text-emerald-400"/> Desempenho e Rotatividade</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Vagas Abertas</p>
                     <p className="text-3xl font-black text-white">{stats.activeVacancies}</p>
                  </div>
                  <div>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Vagas (Total)</p>
                     <p className="text-3xl font-black text-slate-300">{stats.totalVacancies}</p>
                  </div>
                  <div>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Visualizações</p>
                     <p className="text-3xl font-black text-blue-400">{stats.totalViews}</p>
                  </div>
                  <div>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Candidatos</p>
                     <p className="text-3xl font-black text-emerald-400">{stats.totalApplications}</p>
                  </div>
               </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
               <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <BarChart3 size={16} className="text-blue-600"/> Candidatos por Vaga (Top 5)
               </h3>
               {chartData.length > 0 ? (
                  <div className="h-[220px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                           <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} axisLine={false} tickLine={false} />
                           <YAxis tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} axisLine={false} tickLine={false} />
                           <RechartsTooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                           <Bar dataKey="candidatos" name="Candidatos" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               ) : (
                  <div className="h-[220px] flex items-center justify-center text-sm font-medium text-slate-400 border-2 border-dashed border-slate-100 rounded-lg bg-slate-50">
                     Nenhum dado de vaga para exibir o gráfico.
                  </div>
               )}
            </div>
         </div>
      </div>

      <div className="mb-6">
         <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">Histórico de Oportunidades ({vacancies.length})</h3>
         </div>
         {vacancies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {vacancies.map(v => (
                  <div key={v.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col group">
                     <div className="flex items-start justify-between mb-3">
                        <div>
                           <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full inline-block mb-2">{v.code}</span>
                           <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{v.title}</h4>
                        </div>
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border shrink-0 ${
                           v.status === 'Aberta' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                           v.status === 'Pendente' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                           v.status === 'Concluída' ? 'bg-slate-100 text-slate-600 border-slate-300' :
                           'bg-blue-50 text-blue-700 border-blue-200'
                        }`}>{v.status}</span>
                     </div>
                     
                     <div className="flex items-center gap-4 text-xs font-bold text-slate-500 mt-auto pt-4 border-t border-slate-50">
                        <span className="flex items-center gap-1.5"><Users size={14} className="text-slate-400"/> {applications.filter(a => String(a.vacancyId) === String(v.id)).length} Candidatos</span>
                        <span className="text-slate-400 font-medium">•</span>
                        <span className="font-medium">Criada há {v.createdDaysAgo} dias</span>
                        
                        <Link href={`/backoffice/vagas/${v.id}/detalhes`} className="ml-auto flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors">
                           Ver Detalhes <ChevronLeft size={14} className="rotate-180" />
                        </Link>
                     </div>
                  </div>
               ))}
            </div>
         ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center shadow-sm">
               <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto border border-slate-100 mb-4">
                  <Activity size={24} className="text-slate-300" />
               </div>
               <h4 className="font-bold text-slate-800 mb-1">Nenhuma vaga encontrada</h4>
               <p className="text-sm text-slate-500 max-w-md mx-auto">Esta empresa ainda não publicou nenhuma oportunidade ou as vagas foram removidas.</p>
            </div>
         )}
      </div>

    </div>
  );
}
