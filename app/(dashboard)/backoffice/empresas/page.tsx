'use client';

import { Building, Search, Plus, ExternalLink, Activity, Filter, MapPin, BarChart3, TrendingUp, X, CheckCircle, Save, User, Mail } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState, useMemo } from "react";
import { getCompanies, Company, getVacancies, getApplications, addCompany } from "@/lib/db";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

export default function EmpresasBackofficePage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [vacancies, setVacancies] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todas');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const loadData = () => {
     setCompanies(getCompanies());
     setVacancies(getVacancies());
     setApplications(getApplications());
  };

  useEffect(() => {
     setTimeout(loadData, 0);
     window.addEventListener('inova_db_updated', loadData);
     return () => window.removeEventListener('inova_db_updated', loadData);
  }, []);

  const companyStats = useMemo(() => {
     return companies.map(comp => {
        const compVacancies = vacancies.filter(v => v.companyId === comp.id);
        const activeVacancies = compVacancies.filter(v => v.status === 'Aberta').length;
        
        let totalViews = 0;
        let totalApplications = 0;

        compVacancies.forEach(v => {
           const baseSeed = parseInt(v.id.replace(/\D/g, '') || "1", 10);
           totalViews += (baseSeed % 100) + 120;
           totalApplications += applications.filter(a => String(a.vacancyId) === String(v.id)).length;
        });

        const performanceScore = totalViews + (totalApplications * 5); // arbitrarily weighted

        return {
           ...comp,
           totalVacancies: compVacancies.length,
           activeVacancies,
           totalViews,
           totalApplications,
           performanceScore
        };
     }).sort((a, b) => b.performanceScore - a.performanceScore); // Default sort by performance descending
  }, [companies, vacancies, applications]);


  const topCompanies = useMemo(() => {
     return companyStats.slice(0, 5);
  }, [companyStats]);

  const filteredCompanies = useMemo(() => {
     return companyStats.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.cnpj.includes(searchTerm);
        const matchesStatus = statusFilter === 'Todas' || 
           (statusFilter === 'Ativas' && c.status === 'Ativo') ||
           (statusFilter === 'Pendentes' && c.status === 'Pendente') ||
           (statusFilter === 'Inativas' && c.status === 'Inativo');
        return matchesSearch && matchesStatus;
     });
  }, [companyStats, searchTerm, statusFilter]);

  const handleCreateCompany = (e: React.FormEvent) => {
     e.preventDefault();
     const fd = new FormData(e.target as HTMLFormElement);
     
     const newComp = {
        name: fd.get('name') as string,
        cnpj: fd.get('cnpj') as string,
        city: fd.get('city') as string,
        state: fd.get('state') as string,
        bairro: fd.get('bairro') as string,
        email: fd.get('email') as string,
        phone: fd.get('phone') as string,
        representative: fd.get('representative') as string,
        supervisor: fd.get('supervisor') as string,
        status: 'Ativo' as const,
        logoUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(fd.get('name') as string)}&background=random&color=fff&size=128`
     };
     
     addCompany(newComp);
     setIsModalOpen(false);
     setToast('Empresa criada com sucesso!');
     setTimeout(() => setToast(null), 3000);
     loadData();
  };

  const COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

  return (
    <div className="flex flex-col w-full relative">
      {toast && (
        <div className="absolute bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Gestão de Empresas</h2>
          <p className="text-slate-500 text-sm mt-1">Validação, insights de performance e gestão do portfólio de clientes.</p>
        </div>
        <div className="flex items-center gap-2">
           <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
              <Plus size={16} /> Nova Empresa Interna
           </button>
        </div>
      </header>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 shrink-0">
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm lg:col-span-2 flex flex-col">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-4">
               <Activity size={16} className="text-blue-600" /> Conversões por Empresa (Top 5)
            </h3>
            <div className="flex-1 min-h-[200px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topCompanies} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                     <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} axisLine={false} tickLine={false} />
                     <YAxis tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} axisLine={false} tickLine={false} />
                     <RechartsTooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                     <Bar dataKey="totalApplications" name="Candidaturas Recebidas" radius={[4, 4, 0, 0]}>
                        {topCompanies.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-slate-800">
               <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp size={16} className="text-emerald-400" /> Rank de Performance
               </h3>
               <p className="text-[10px] text-slate-400 mt-1">Empresas com melhor engajamento de candidatos</p>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
               <ul className="space-y-1">
                  {topCompanies.map((comp, idx) => (
                     <li key={comp.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${idx === 0 ? 'bg-amber-400 text-amber-900' : idx === 1 ? 'bg-slate-300 text-slate-800' : idx === 2 ? 'bg-emerald-600 text-emerald-100' : 'bg-slate-800 text-slate-400'}`}>
                           {idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                           <p className="text-sm font-bold text-white truncate">{comp.name}</p>
                           <p className="text-[10px] text-slate-400 font-mono">Score: {comp.performanceScore}</p>
                        </div>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </div>

      {/* Persistent Filters Area */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm shrink-0 mb-4 flex flex-wrap gap-4 items-end">
         <div className="flex-1 min-w-[250px]">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Empresa</label>
            <div className="relative">
               <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
               <input 
                 type="text" 
                 placeholder="Razão Social, Nome Fantasia ou CNPJ..." 
                 value={searchTerm}
                 onChange={e => setSearchTerm(e.target.value)}
                 className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" 
               />
            </div>
         </div>
         <div className="w-48">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status de Cadastro</label>
            <select 
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
            >
               <option value="Todas">Todas</option>
               <option value="Ativas">Ativas</option>
               <option value="Pendentes">Aguardando Validação</option>
               <option value="Inativas">Inativas / Bloqueadas</option>
            </select>
         </div>
         <button className="h-[38px] px-4 bg-slate-100 text-slate-700 font-semibold rounded-lg text-sm hover:bg-slate-200 flex items-center justify-center gap-2">
            <Filter size={16} /> Mais Filtros
         </button>
      </div>

      <div className="mt-2 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-1">
          {filteredCompanies.map(comp => (
            <div key={comp.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col group">
               <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                     {comp.logoUrl ? (
                        <img src={comp.logoUrl} alt={`Logo ${comp.name}`} className="w-14 h-14 rounded-xl shrink-0 object-cover border border-slate-200 bg-white shadow-sm" />
                     ) : (
                        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(comp.name)}&background=random&color=fff&size=128`} alt={`Logo ${comp.name}`} className="w-14 h-14 rounded-xl shrink-0 object-cover border border-slate-200 bg-white shadow-sm" />
                     )}
                     <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-lg leading-tight mb-1">
                           {comp.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-mono">CNPJ: {comp.cnpj}</p>
                     </div>
                  </div>
               </div>

               <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                     <User size={16} className="text-slate-400"/> {comp.representative}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                     <Mail size={16} className="text-slate-400"/> <span className="truncate">{comp.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                     <MapPin size={16} className="text-slate-400"/> <span className="truncate">{comp.city}, {comp.state} - {comp.bairro}</span>
                  </div>
               </div>

               <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex flex-col gap-1.5">
                     {comp.status === 'Ativo' ? (
                        <span className="inline-flex w-fit items-center px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">Ativa</span>
                     ) : comp.status === 'Pendente' ? (
                        <span className="inline-flex w-fit items-center px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200">Pendente</span>
                     ) : (
                        <span className="inline-flex w-fit items-center px-2 py-0.5 bg-red-50 text-red-700 text-[10px] font-bold rounded uppercase tracking-wider border border-red-200">Inativa</span>
                     )}
                     <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                        <Activity size={14}/> <span className={comp.activeVacancies > 0 ? "text-blue-600" : ""}>{comp.activeVacancies} Vagas</span>
                     </div>
                  </div>
                  
                  {comp.status === 'Pendente' ? (
                     <Link href={`/backoffice/empresas/${comp.id}`} className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
                       Verificar
                     </Link>
                  ) : (
                     <Link href={`/backoffice/empresas/${comp.id}`} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                        Abrir Ficha <ExternalLink size={14} />
                     </Link>
                  )}
               </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
         <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
               <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                     <Building size={18} className="text-blue-600" /> Cadastrar Nova Empresa
                  </h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
               </div>
               <div className="p-6 overflow-y-auto w-full">
                  <form id="add-company-form" onSubmit={handleCreateCompany} className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="block text-xs font-bold text-slate-600 mb-1">Razão Social / Nome Fantasia *</label>
                           <input type="text" name="name" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-slate-600 mb-1">CNPJ *</label>
                           <input type="text" name="cnpj" required placeholder="00.000.000/0000-00" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                     </div>
                     <div className="grid grid-cols-5 gap-4">
                        <div className="col-span-2">
                           <label className="block text-xs font-bold text-slate-600 mb-1">Cidade *</label>
                           <input type="text" name="city" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                        <div className="col-span-1">
                           <label className="block text-xs font-bold text-slate-600 mb-1">Estado *</label>
                           <input type="text" name="state" required maxLength={2} placeholder="SP" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 uppercase" />
                        </div>
                        <div className="col-span-2">
                           <label className="block text-xs font-bold text-slate-600 mb-1">Bairro *</label>
                           <input type="text" name="bairro" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="block text-xs font-bold text-slate-600 mb-1">Email Corporativo *</label>
                           <input type="email" name="email" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-slate-600 mb-1">Telefone / WhatsApp *</label>
                           <input type="text" name="phone" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="block text-xs font-bold text-slate-600 mb-1">Representante (RH ou Gestão) *</label>
                           <input type="text" name="representative" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-slate-600 mb-1">Supervisor de Estágio *</label>
                           <input type="text" name="supervisor" required className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500" />
                        </div>
                     </div>
                  </form>
               </div>
               <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
                  <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-lg hover:bg-slate-50 transition-colors">Cancelar</button>
                  <button type="submit" form="add-company-form" className="px-5 py-2 bg-blue-600 text-white font-bold text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm">
                     <Save size={16} /> Salvar Empresa
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
