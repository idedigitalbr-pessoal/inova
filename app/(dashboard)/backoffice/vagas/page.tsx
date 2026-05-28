'use client';

import { Briefcase, Search, Plus, Filter, Users, Building, AlertCircle, X, Check, Eye, TrendingUp, BarChart3, PieChartIcon, Activity, RefreshCw } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState, useMemo } from 'react';
import { getVacancies, Vacancy, getApplications, addVacancy, updateVacancyStatus, updateVacancy, resetDatabase } from '@/lib/db';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

export default function VagasBackofficePage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  
  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todas');
  const [typeFilter, setTypeFilter] = useState('Todos');

  const [viewMode, setViewMode] = useState<'lista' | 'kanban'>('kanban');

  // Modal State
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('Tech Solutions BR');
  const [newCity, setNewCity] = useState('São Paulo');
  const [newBairro, setNewBairro] = useState('Centro');
  const [newType, setNewType] = useState<'estagio' | 'aprendiz'>('estagio');
  const [newSalary, setNewSalary] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newRequirements, setNewRequirements] = useState('');
  const [newUrgency, setNewUrgency] = useState(false);

  // Vacancy Details Modal State
  const [selectedVacancyId, setSelectedVacancyId] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    if (source.droppableId !== destination.droppableId) {
      // Optimistic update for react-dnd
      const newVacancies = [...vacancies];
      const vIndex = newVacancies.findIndex(v => v.id === draggableId);
      if (vIndex > -1) {
         newVacancies[vIndex] = { ...newVacancies[vIndex], status: destination.droppableId as any };
         setVacancies(newVacancies);
      }

      updateVacancyStatus(draggableId, destination.droppableId as any);
      setToast('Status da vaga atualizado no Kanban.');
      setTimeout(() => setToast(null), 3000);
    }
  };

  useEffect(() => {
    const loadVacanciesAndApps = () => {
      setVacancies(getVacancies());
      setApplications(getApplications());
    };

    loadVacanciesAndApps();
    window.addEventListener('inova_db_updated', loadVacanciesAndApps);
    return () => {
       window.removeEventListener('inova_db_updated', loadVacanciesAndApps);
    };
  }, []);

  const handleCreateVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) return;

    const requirementsArr = newRequirements.split('\n').map(r => r.trim()).filter(r => r.length > 0);

    const nextId = vacancies.length + 10;
    addVacancy({
      title: newTitle,
      companyId: `comp-${nextId}`,
      companyName: newCompany,
      city: newCity,
      state: 'SP',
      bairro: newBairro,
      type: newType,
      description: newDescription,
      requirements: requirementsArr.length > 0 ? requirementsArr : ["Disponibilidade imediata"],
      salary: newSalary || undefined,
      status: 'Aberta',
      urgency: newUrgency
    });

    // Reset Form
    setNewTitle('');
    setNewDescription('');
    setNewRequirements('');
    setNewSalary('');
    setNewUrgency(false);
    setIsOpenModal(false);

    showNotification("Nova vaga operacional criada e publicada no banco!");
  };

  const showNotification = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Filtration logic
  const filtered = vacancies.filter(v => {
    const matchesSearch = !searchTerm || 
                          v.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.id.includes(searchTerm);

    const matchesStatus = statusFilter === 'Todas' || 
                          (statusFilter === 'Aberta' && v.status === 'Aberta') ||
                          (statusFilter === 'Em Triagem' && v.status === 'Em Triagem') ||
                          (statusFilter === 'Concluída' && v.status === 'Concluída');

    const matchesType = typeFilter === 'Todos' || v.type === typeFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate Analytics
  const analytics = useMemo(() => {
    const totalActive = vacancies.filter(v => v.status !== 'Concluída').length;
    const totalApps = applications.length;
    const totalHired = applications.filter(a => a.status === 'Contratado').length;
    
    // Type Distribution for Pie Chart
    const estagioCount = vacancies.filter(v => v.type === 'estagio').length;
    const aprendizCount = vacancies.filter(v => v.type === 'aprendiz').length;
    const typeDistribution = [
      { name: 'Estágio', value: estagioCount, color: '#3b82f6' },
      { name: 'Jovem Aprendiz', value: aprendizCount, color: '#10b981' }
    ];

    // Funnel Data for Bar Chart
    const funnelData = [
      { name: 'Inscritos', total: totalApps, fill: '#64748b' },
      { name: 'Triagem', total: applications.filter(a => a.status === 'Em Triagem' || a.status === 'Pré-selecionado' || a.status === 'Encaminhado' || a.status === 'Vinculado' || a.status === 'Contratado').length, fill: '#6366f1' },
      { name: 'Entrevistas', total: applications.filter(a => a.status === 'Encaminhado' || a.status === 'Vinculado' || a.status === 'Contratado').length, fill: '#f59e0b' },
      { name: 'Eleitos', total: totalHired, fill: '#10b981' }
    ];

    // Mock Views over past weeks
    const viabilidadeSemanal = [
      { name: 'Sem 1', views: 400, clicks: 240 },
      { name: 'Sem 2', views: 300, clicks: 139 },
      { name: 'Sem 3', views: 550, clicks: 380 },
      { name: 'Sem 4', views: 420, clicks: 290 },
    ];

    return { totalActive, totalApps, totalHired, typeDistribution, funnelData, viabilidadeSemanal };
  }, [vacancies, applications]);

  return (
    <div className="flex flex-col w-full min-h-screen relative text-slate-800 animate-fade-in">
       
       {toast && (
         <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2">
            <Check size={16} className="text-emerald-400" />
            {toast}
         </div>
       )}

       <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Gestão de Vagas & Desempenho</h2>
          <p className="text-slate-500 text-sm mt-1">Acompanhamento e administração das vagas operacionais e visão geral do funil.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 shadow-inner">
             <button
               onClick={() => setViewMode('kanban')}
               className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                 viewMode === 'kanban' 
                   ? 'bg-white text-slate-800 shadow-sm' 
                   : 'text-slate-500 hover:text-slate-700'
               }`}
             >
               Pipeline Kanban
             </button>
             <button
               onClick={() => setViewMode('lista')}
               className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                 viewMode === 'lista' 
                   ? 'bg-white text-slate-800 shadow-sm' 
                   : 'text-slate-500 hover:text-slate-700'
               }`}
             >
               Lista de Vagas
             </button>
           </div>
           
           <button 
             onClick={() => {
               resetDatabase();
               setVacancies(getVacancies());
               setApplications(getApplications());
               setToast('Dados recarregados.');
               setTimeout(() => setToast(null), 3000);
             }}
             className="flex items-center gap-2 bg-slate-100 text-slate-700 border border-slate-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
           >
              <RefreshCw size={16} /> Recarregar Dados Base
           </button>
           <button 
             onClick={() => setIsOpenModal(true)}
             className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
           >
              <Plus size={16} /> Nova Vaga Operacional
           </button>
        </div>
      </header>

      {/* Overview KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
         <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Vagas Ativas</p>
               <h4 className="text-2xl font-black text-slate-800">{analytics.totalActive}</h4>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
               <Briefcase size={20} />
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total de Inscrições</p>
               <h4 className="text-2xl font-black text-slate-800">{analytics.totalApps}</h4>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
               <Users size={20} />
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Eleitos / Contratados</p>
               <h4 className="text-2xl font-black text-slate-800">{analytics.totalHired}</h4>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
               <Check size={20} />
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Taxa de Conversão</p>
               <h4 className="text-2xl font-black text-slate-800">
                  {analytics.totalApps > 0 ? ((analytics.totalHired / analytics.totalApps) * 100).toFixed(1) : 0}%
               </h4>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
               <TrendingUp size={20} />
            </div>
         </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
         {/* Funnel Chart */}
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm lg:col-span-1">
            <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
               <BarChart3 size={14} className="text-blue-600" /> Funil Geral de Talentos
            </h3>
            <div className="h-56">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.funnelData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                     <XAxis type="number" fontSize={10} axisLine={false} tickLine={false} />
                     <YAxis dataKey="name" type="category" fontSize={10} fontWeight={600} width={80} axisLine={false} tickLine={false} />
                     <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px', fontWeight: 'bold' }} />
                     <Bar dataKey="total" radius={[0, 4, 4, 0]} maxBarSize={40} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Distribution Chart */}
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm lg:col-span-1">
            <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
               <PieChartIcon size={14} className="text-emerald-500" /> Vagas por Modalidade
            </h3>
            <div className="h-56 relative flex items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie data={analytics.typeDistribution} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                        {analytics.typeDistribution.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Pie>
                     <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                     <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 600, bottom: 0 }} />
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-6">
                  <span className="text-2xl font-black text-slate-800">{analytics.typeDistribution.reduce((a, b) => a + b.value, 0)}</span>
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Total</span>
               </div>
            </div>
         </div>

         {/* Engagement Trajectory */}
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm lg:col-span-1">
            <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
               <Activity size={14} className="text-amber-500" /> Acessos às Vagas (Mês)
            </h3>
            <div className="h-56">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.viabilidadeSemanal} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                     <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                     <YAxis fontSize={10} axisLine={false} tickLine={false} />
                     <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                     <Line type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} name="Visualizações" />
                     <Line type="monotone" dataKey="clicks" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} name="Cliques de Interesse" />
                     <Legend iconType="plainline" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                  </LineChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* Dynamic Filter Area */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm shrink-0 mb-4 flex flex-wrap gap-4 items-end">
         <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Vaga</label>
            <div className="relative">
               <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
               <input 
                 type="text" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 placeholder="Código, Empresa ou Cargo..." 
                 className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" 
               />
            </div>
         </div>
         <div className="w-48">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status da Vaga</label>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white outline-none focus:ring-2 focus:ring-blue-600"
            >
               <option value="Todas">Todas as Vagas</option>
               <option value="Aberta">Aberta (Ativa)</option>
               <option value="Em Triagem">Em Triagem</option>
               <option value="Concluída">Fechada/Concluída</option>
            </select>
         </div>
         <div className="w-48">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tipo de Vaga</label>
            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white outline-none focus:ring-2 focus:ring-blue-600"
            >
               <option value="Todos">Todos</option>
               <option value="aprendiz">Jovem Aprendiz</option>
               <option value="estagio">Estágio de Ensino</option>
            </select>
         </div>
      </div>

      {viewMode === 'lista' ? (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-[500px]">
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap min-w-[900px]">
              <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider w-20">Código</th>
                  <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Cargo & Tipo</th>
                  <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Empresa Contratante</th>
                  <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Funil Interno</th>
                  <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status do Processo</th>
                  <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Controles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                 {filtered.length > 0 ? (
                   filtered.map((v) => {
                     // Count applications for this vacancy
                     const vApps = applications.filter(a => String(a.vacancyId) === String(v.id));
                     const totalApplied = vApps.length;
                     const triagedCount = vApps.filter(a => a.status !== 'Inscrito' && a.status !== 'Contratado').length;
                     const hiredCount = vApps.filter(a => a.status === 'Contratado').length;
  
                     return (
                       <tr key={v.id} className="hover:bg-blue-50/20 transition-colors group">
                          <td className="px-5 py-4 align-middle font-mono text-slate-500 text-xs text-center border-r border-slate-100">#{v.id}</td>
                          <td className="px-5 py-3 align-middle">
                            <Link href={`/backoffice/vagas/${v.id}`} className="font-bold text-blue-600 hover:underline">{v.title}</Link>
                            <div className="flex items-center gap-2 mt-1">
                               <span className="text-[11px] font-medium text-slate-500 uppercase">
                                 {v.type === 'estagio' ? 'Estágio de Ensino' : 'Jovem Aprendiz'}
                               </span>
                               {v.salary && (
                                 <>
                                   <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                   <span className="text-[11px] font-semibold text-slate-500">{v.salary}</span>
                                 </>
                               )}
                            </div>
                          </td>
                          <td className="px-5 py-3 align-middle">
                            <div className="font-medium text-slate-850 flex items-center gap-2">
                               <Building size={14} className="text-slate-400" /> {v.companyName}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5 ml-5">{v.city}, SP - {v.bairro}</div>
                          </td>
                          <td className="px-5 py-3 align-middle">
                            <div className="flex items-center gap-4 text-xs font-semibold">
                               <div className="text-center">
                                 <p className="text-slate-900 font-bold text-sm">{totalApplied}</p>
                                 <p className="text-[9px] text-slate-400 uppercase tracking-widest font-black">Escopo</p>
                               </div>
                               <span className="text-slate-300">/</span>
                               <div className="text-center">
                                 <p className="text-indigo-600 font-bold text-sm">{triagedCount}</p>
                                 <p className="text-[9px] text-indigo-400 uppercase tracking-widest font-black">Triagem</p>
                               </div>
                               <span className="text-slate-300">/</span>
                               <div className="text-center">
                                 <p className="text-emerald-600 font-bold text-sm">{hiredCount}</p>
                                 <p className="text-[9px] text-emerald-400 uppercase tracking-widest font-black">Eleitos</p>
                               </div>
                            </div>
                          </td>
                          <td className="px-5 py-3 align-middle">
                             <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider border ${
                               v.status === 'Aberta' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                               v.status === 'Em Triagem' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                               v.status === 'Concluída' ? 'bg-slate-50 text-slate-500 border-slate-200' :
                               'bg-slate-100 text-slate-600 border-slate-200'
                             }`}>
                                {v.status}
                             </span>
                             {v.urgency && (
                               <div className="text-[10px] text-amber-600 flex items-center gap-1 mt-1 font-semibold"><AlertCircle size={11} /> Urgente</div>
                             )}
                          </td>
                          <td className="px-5 py-3 align-middle text-right">
                             <Link href={`/backoffice/vagas/${v.id}`} className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-slate-900 text-white font-bold text-xs rounded hover:bg-slate-800 shadow-sm transition-colors cursor-pointer">
                                <Eye size={12} /> Gerenciar Funil 
                             </Link>
                          </td>
                       </tr>
                     );
                   })
                 ) : (
                   <tr>
                      <td colSpan={6} className="text-center py-12 text-slate-500">Nenhuma vaga ativa atende a esses critérios.</td>
                   </tr>
                 )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="flex-1 flex items-start gap-4 overflow-x-auto pb-4 snap-x min-h-[600px] relative">
            {['Pendente', 'Aberta', 'Em Triagem', 'Processo Final', 'Concluída', 'Cancelada'].map(statusCol => {
               const colVacancies = filtered.filter(v => v.status === statusCol);
               
               let colBg = 'bg-slate-100';
               let colBorder = 'border-slate-200';
               let txtColor = 'text-slate-700';

               if (statusCol === 'Pendente') {
                 colBg = 'bg-amber-50/50'; colBorder = 'border-amber-100'; txtColor = 'text-amber-800';
               } else if (statusCol === 'Aberta') {
                 colBg = 'bg-emerald-50/50'; colBorder = 'border-emerald-100'; txtColor = 'text-emerald-800';
               } else if (statusCol === 'Em Triagem') {
                 colBg = 'bg-indigo-50/50'; colBorder = 'border-indigo-100'; txtColor = 'text-indigo-800';
               } else if (statusCol === 'Processo Final') {
                 colBg = 'bg-blue-50/50'; colBorder = 'border-blue-100'; txtColor = 'text-blue-800';
               }

               return (
                  <div key={statusCol} className={`w-[320px] min-w-[320px] shrink-0 rounded-xl border ${colBorder} ${colBg} flex flex-col max-h-full snap-start`}>
                     <div className="p-3 border-b border-black/5 flex items-center justify-between shrink-0">
                        <h3 className={`font-black text-[11px] uppercase tracking-wider ${txtColor}`}>{statusCol}</h3>
                        <span className="bg-white px-2 py-0.5 rounded-full text-xs font-bold text-slate-500 shadow-sm">{colVacancies.length}</span>
                     </div>
                     <Droppable droppableId={statusCol}>
                        {(provided) => (
                           <div ref={provided.innerRef} {...provided.droppableProps} className="p-3 overflow-y-auto flex-1 space-y-3 min-h-[100px]">
                              {colVacancies.length > 0 ? colVacancies.map((v, index) => {
                                 const vApps = applications.filter(a => String(a.vacancyId) === String(v.id));
                                 const totalApplied = vApps.length;
                                 return (
                                    <Draggable draggableId={v.id} index={index} key={v.id}>
                                       {(provided) => (
                                          <div 
                                             ref={provided.innerRef} 
                                             {...provided.draggableProps} 
                                             {...provided.dragHandleProps}
                                             className="bg-white border border-slate-200 rounded-xl shadow-sm hover:border-blue-400 transition-colors group cursor-grab active:cursor-grabbing"
                                          >
                                             <div className="p-4">
                                                <div className="flex justify-between items-start mb-2">
                                                   <button onClick={() => setSelectedVacancyId(v.id)} className="font-bold text-blue-700 hover:underline leading-tight text-sm text-left">
                                                      {v.title}
                                                   </button>
                                                   {v.urgency && <AlertCircle size={14} className="text-amber-500 shrink-0 ml-2" />}
                                                </div>
                                                
                                                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                                                   <Building size={12} /> <span className="truncate">{v.companyName}</span>
                                                </div>
                                                
                                                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                                                   <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">
                                                      {v.type === 'estagio' ? 'Estágio' : 'Aprendiz'}
                                                   </span>
                                                   <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                                                      <Users size={12} className="text-slate-400" />
                                                      {totalApplied} cands
                                                   </div>
                                                </div>
                                                
                                                <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between">
                                                   <Link href={`/backoffice/vagas/${v.id}/detalhes`} className="text-[10px] font-bold text-slate-500 flex items-center gap-1 hover:text-blue-600 transition-colors">
                                                      <Eye size={12} /> Ver Detalhes
                                                   </Link>
                                                   <Link href={`/backoffice/vagas/${v.id}`} className="text-[10px] font-bold text-blue-600 flex items-center gap-1 hover:underline transition-colors">
                                                      Ir para Funil
                                                   </Link>
                                                </div>
                                             </div>
                                          </div>
                                       )}
                                    </Draggable>
                                 );
                              }) : null}
                              {provided.placeholder}
                              {colVacancies.length === 0 && (
                                 <div className="text-center py-6">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-4">Solte aqui</p>
                                 </div>
                              )}
                           </div>
                        )}
                     </Droppable>
                  </div>
               );
            })}
          </div>
        </DragDropContext>
      )}

      {/* Create Vacancy Modal Popup */}
      {isOpenModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
           <form onSubmit={handleCreateVacancy} className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="px-6 py-4 border-b border-slate-150 flex items-center justify-between shrink-0 bg-slate-50">
                 <h3 className="font-bold text-slate-900 text-base">Nova Vaga Unificada INOVA</h3>
                 <button type="button" onClick={() => setIsOpenModal(false)} className="text-slate-400 hover:text-slate-600 focus:outline-none">
                    <X size={20} />
                 </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Título da Oportunidade *</label>
                    <input 
                      type="text" 
                      required 
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Ex: Jovem Aprendiz Administrativo" 
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-blue-600 bg-white" 
                    />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-slate-600 mb-1">Empresa Contratante *</label>
                       <select 
                         value={newCompany}
                         onChange={(e) => setNewCompany(e.target.value)}
                         className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none bg-white"
                       >
                          <option value="Tech Solutions BR">Tech Solutions BR</option>
                          <option value="Logística Express S.A.">Logística Express S.A.</option>
                          <option value="Indústrias XYZ">Indústrias XYZ</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-slate-600 mb-1">Modalidade *</label>
                       <select 
                         value={newType}
                         onChange={(e) => setNewType(e.target.value as any)}
                         className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none bg-white"
                       >
                          <option value="estagio">Estágio de Ensino</option>
                          <option value="aprendiz">Jovem Aprendiz</option>
                       </select>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-slate-600 mb-1">Cidade Principal</label>
                       <input 
                         type="text"
                         value={newCity}
                         onChange={(e) => setNewCity(e.target.value)}
                         placeholder="Ex: São Paulo" 
                         className="w-full px-3 py-2 text-sm border border-slate-300 text-slate-800 rounded-lg outline-none bg-white" 
                       />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-slate-600 mb-1">Bairro</label>
                       <input 
                         type="text" 
                         value={newBairro}
                         onChange={(e) => setNewBairro(e.target.value)}
                         placeholder="Ex: Pinheiros" 
                         className="w-full px-3 py-2 text-sm border border-slate-300 text-slate-800 rounded-lg outline-none bg-white" 
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-slate-600 mb-1">Bolsa / Salário (Mensal)</label>
                       <input 
                         type="text" 
                         value={newSalary}
                         onChange={(e) => setNewSalary(e.target.value)}
                         placeholder="Ex: R$ 1.200,00" 
                         className="w-full px-3 py-2 text-sm border border-slate-300 text-slate-800 rounded-lg outline-none bg-white" 
                       />
                    </div>
                    <div className="flex items-center pt-5">
                       <input 
                         type="checkbox" 
                         id="urgencyAdd" 
                         checked={newUrgency}
                         onChange={(e) => setNewUrgency(e.target.checked)}
                         className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" 
                       />
                       <label htmlFor="urgencyAdd" className="ml-2 text-xs font-bold text-slate-700 cursor-pointer">Sinalizar vaga como Urgente</label>
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Descrição das Atividades *</label>
                    <textarea 
                      required 
                      rows={3} 
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      placeholder="Identifique as rotinas operacionais..." 
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-blue-600 resize-none bg-white" 
                    />
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Requisitos (1 por linha)</label>
                    <textarea 
                      rows={3} 
                      value={newRequirements}
                      onChange={(e) => setNewRequirements(e.target.value)}
                      placeholder="Ex: Cursando Administração de Empresas&#10;Residir na zona Sul ou Oeste" 
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-blue-600 resize-none bg-white font-mono text-[11px]" 
                    />
                 </div>
              </div>
              <div className="px-6 py-4.5 bg-slate-50 border-t border-slate-150 flex gap-2 justify-end shrink-0">
                 <button 
                   type="button" 
                   onClick={() => setIsOpenModal(false)}
                   className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-105"
                 >
                    Cancelar
                 </button>
                 <button 
                   type="submit" 
                   className="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 shadow-sm"
                 >
                    Criar e Ativar Vaga
                 </button>
              </div>
           </form>
        </div>
      )}



    </div>
  );
}
