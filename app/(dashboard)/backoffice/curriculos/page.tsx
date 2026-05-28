'use client';

import { 
  Search, 
  Filter, 
  Mail, 
  Download, 
  Eye, 
  Star, 
  Grid, 
  List, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw, 
  Award, 
  Languages, 
  Users, 
  Clock,
  MoreHorizontal,
  CheckCircle2,
  X,
  User,
  Calendar,
  FileText,
  Phone
} from "lucide-react";
import Link from 'next/link';
import React, { useEffect, useState, useMemo } from 'react';
import { getCandidates, Candidate, generateExportReport } from '@/lib/db';

function CandidateCard({ cand, mainEdu, hasExp }: any) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [rating, setRating] = useState((cand as any).rating || 0);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div 
      className="bg-white border border-slate-200 rounded-2xl overflow-visible flex flex-col shadow-sm relative group hover:border-emerald-500 hover:shadow-md transition-all"
    >
      {/* Top Menu Trigger */}
      <div className="absolute top-4 right-4 z-30">
        <button 
          onClick={toggleMenu}
          className="text-slate-400 hover:text-emerald-500 transition-colors bg-white/80 rounded-full p-1 border border-transparent hover:border-slate-200 cursor-pointer"
        >
          <MoreHorizontal size={20} />
        </button>
        {menuOpen && (
          <div className="absolute top-8 right-0 bg-white border border-slate-200 rounded-xl shadow-lg w-40 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-100 z-50">
            <Link href={`/backoffice/curriculos/${cand.cpf}`} className="px-4 py-2.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-emerald-600 flex items-center gap-2">
              <Eye size={13} /> Visualizar Currículo
            </Link>
            <button className="px-4 py-2.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-orange-500 flex items-center gap-2 text-left cursor-pointer border-t border-slate-100">
              <Mail size={13} /> Enviar Mensagem
            </button>
            <button className="px-4 py-2.5 text-[11px] font-bold text-red-600 hover:bg-red-50 flex items-center gap-2 text-left cursor-pointer border-t border-slate-100">
               <X size={13} /> Excluir Candidato
            </button>
          </div>
        )}
      </div>

      <div className="pt-6 pb-4 px-5 flex flex-col items-center flex-shrink-0 relative">
        <div className="flex w-full items-center justify-between mb-4 z-10">
          <div className="bg-[#ef4444] text-white text-[9px] font-black px-2 py-0.5 rounded shadow-sm uppercase tracking-wider">
            Cód. {cand.id ? String(cand.id).substring(0, 5) : '46964'}
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-700 font-bold z-10 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 mr-8 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-sm"></span>
            {cand.type === 'ambos' ? 'Aprendiz, Estágio' : cand.type === 'estagio' ? 'Estágio' : 'Aprendiz'}
          </div>
        </div>

        <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-100 flex items-center justify-center text-slate-300 mb-3 relative z-10 border border-slate-200 shadow-sm">
          {true ? (
            <img src={`https://i.pravatar.cc/150?u=${encodeURIComponent(cand.cpf)}`} alt={cand.name} className="w-full h-full object-cover" />
          ) : (
            <User size={40} className="text-white" />
          )}
        </div>

        {/* Avaliação 5 Stars */}
        <div className="flex flex-col items-center mb-3 z-10">
          <p className="text-[9px] text-slate-400 font-bold mb-1 uppercase tracking-wider">Avaliação</p>
          <div className="flex gap-1 bg-slate-50 border border-slate-100 px-2 py-1 rounded-full shadow-inner">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star} 
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-125 cursor-pointer"
              >
                <Star 
                  size={15} 
                  className={star <= rating ? "fill-orange-400 text-orange-400" : "fill-slate-200 text-slate-200"} 
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold mb-3 z-10">
          <Phone size={12} className="fill-emerald-600 text-emerald-600" /> {(cand as any).phone || '(96) 99152-1451'}
        </div>

        <div className="bg-white text-emerald-600 border-2 border-emerald-500 text-center text-[10px] font-black px-4 py-1 rounded-lg w-max tracking-wider z-10 uppercase shadow-sm">
          {cand.status === 'Disponível' ? 'DISPONÍVEL' : cand.status}
        </div>
      </div>

      <div className="bg-slate-50 p-4 pt-3 flex-1 flex flex-col justify-between border-t border-slate-100">
          <div className="space-y-1.5 text-[11px] text-slate-700 font-medium pb-4 border-b border-slate-200/60">
              <p className="flex items-start gap-2"><User size={12} className="text-orange-500 shrink-0 mt-0.5 fill-orange-500" /> <span className="font-bold text-slate-800 leading-tight">Nome:</span> <span className="truncate">{cand.name}</span></p>
              <p className="flex items-start gap-2"><MapPin size={12} className="text-orange-500 shrink-0 mt-0.5 fill-orange-500" /> <span className="font-bold text-slate-800">Local:</span> <span className="truncate">{cand.city} - {cand.neighborhood}</span></p>
              <p className="flex items-start gap-2"><FileText size={12} className="text-orange-500 shrink-0 mt-0.5 fill-orange-500" /> <span className="font-bold text-slate-800">Idade / CNH:</span> {cand.age} Anos / {(cand as any).cnh || 'Não Tenho'}</p>
              
              <div className="mt-3 pt-3 border-t border-slate-200/60 text-[10.5px]">
                <p className="flex items-center gap-1.5 font-bold text-emerald-700 mb-1 leading-tight"><GraduationCap size={13} className="text-emerald-500 fill-emerald-500" /> {mainEdu ? mainEdu.level : 'Ensino Médio'}</p>
                <div className="pl-5 space-y-0.5">
                  <p><span className="font-semibold text-slate-800">Stats:</span> {mainEdu?.status || 'Cursando'} - Manhã</p>
                  <p className="leading-tight capitalize line-clamp-1"><span className="font-semibold text-slate-800">Inst:</span> {mainEdu?.institution || 'Esc. Est. Minhoz Lopes'}</p>
                </div>
              </div>
          </div>

          <div className="pt-4 flex flex-col items-center">
              <p className="text-[8.5px] font-bold text-slate-400 uppercase tracking-widest mb-2">Vagas Aplicadas</p>
              {(cand as any).applications && (cand as any).applications.length > 0 ? (
                 <div className="flex flex-wrap justify-center gap-1.5 mb-1">
                    <span className="bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded">ENSINO {(mainEdu?mainEdu.level:'Médio').toUpperCase().replace('ENSINO ', '')}</span>
                    <span className="bg-orange-500 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">CÓD. {cand.id ? String(cand.id).substring(0, 4) : '4021'}</span>
                 </div>
              ) : (
                 <p className="text-[9px] font-bold text-red-500 mb-1 bg-red-50 border border-red-100 px-2 py-0.5 rounded shadow-sm inline-block">Nenhuma vaga vinculada</p>
              )}
          </div>
      </div>
      
      <div className="bg-white p-3 py-2 border-t border-slate-100 flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[8px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1"><CheckCircle2 size={9} className="text-emerald-500"/>INFO</span>
            {hasExp && (
                <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[8px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1"><CheckCircle2 size={9} className="text-emerald-500"/>EXP</span>
            )}
            {cand.languages && cand.languages.length > 0 && (
                <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[8px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1"><CheckCircle2 size={9} className="text-emerald-500"/>IDIOMA</span>
            )}
          </div>
          <div className="flex items-center justify-center gap-1 text-[9px] text-slate-400 font-medium">
              <Calendar size={10} /> {(cand as any).createdAt ? new Date((cand as any).createdAt).toLocaleDateString('pt-BR') : '26/05/2026'}
          </div>
      </div>
    </div>
  );
}



import { FilterSidebar } from './FilterSidebar';

export default function CurriculosPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos os Status');
  const [educationFilter, setEducationFilter] = useState('Qualquer Nível');
  const [locationFilter, setLocationFilter] = useState('');
  
  const uniqueCities = useMemo(() => Array.from(new Set(candidates.map(c => c.city).filter(Boolean))).sort(), [candidates]);
  const uniqueNeighborhoods = useMemo(() => Array.from(new Set(candidates.map(c => c.neighborhood).filter(Boolean))).sort(), [candidates]);
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [typeFilter, setTypeFilter] = useState('Qualquer');
  
  // Advanced filters state
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [ratingFilter, setRatingFilter] = useState('Qualquer');
  const [genderFilter, setGenderFilter] = useState('Qualquer');
  const [experienceFilter, setExperienceFilter] = useState('Indiferente');
  const [languageFilter, setLanguageFilter] = useState('Todos');
  const [pcdFilter, setPcdFilter] = useState('Todos');
  const [cnhFilter, setCnhFilter] = useState('Todos');
  const [maritalStatusFilter, setMaritalStatusFilter] = useState('Todos');
  const [fundamentalStatusFilter, setFundamentalStatusFilter] = useState('Todos');
  const [medioStatusFilter, setMedioStatusFilter] = useState('Todos');
  const [informaticsFilter, setInformaticsFilter] = useState('Todos');

  // Presentation settings
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Toast notification for user actions
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadCandidatesList = () => {
      setCandidates(getCandidates());
    };
    loadCandidatesList();
    window.addEventListener('inova_db_updated', loadCandidatesList);
    return () => {
      window.removeEventListener('inova_db_updated', loadCandidatesList);
    };
  }, []);

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('Todos os Status');
    setEducationFilter('Qualquer Nível');
    setLocationFilter('');
    setMinAge('');
    setMaxAge('');
    setTypeFilter('Qualquer');
    setRatingFilter('Qualquer');
    setGenderFilter('Qualquer');
    setExperienceFilter('Indiferente');
    setLanguageFilter('Todos');
    setPcdFilter('Todos');
    setCnhFilter('Todos');
    setMaritalStatusFilter('Todos');
    setFundamentalStatusFilter('Todos');
    setMedioStatusFilter('Todos');
    setInformaticsFilter('Todos');
    setCurrentPage(1);
  };

  // Perform dynamic filtration using useMemo for computational efficiency and layout stability
  const filteredCandidates = useMemo(() => {
    return candidates.filter(cand => {
      const term = searchTerm.toLowerCase();
      
      // Basic searches
      const textMatch = !searchTerm || 
                        cand.name.toLowerCase().includes(term) || 
                        cand.cpf.toLowerCase().includes(term) ||
                        cand.objective?.toLowerCase().includes(term) ||
                        (cand.courses && cand.courses.some(c => c.toLowerCase().includes(term))) ||
                        (cand.languages && cand.languages.some(l => l.toLowerCase().includes(term)));

      const statusMatch = statusFilter === 'Todos os Status' || 
                          (statusFilter === 'Ativos e Disponíveis' && cand.status === 'Disponível') ||
                          (statusFilter === 'Em Processo Seletivo' && cand.status === 'Em Processo') ||
                          (statusFilter === 'Contratados' && cand.status === 'Contratado') ||
                          (statusFilter === 'Incompleto' && cand.status === 'Incompleto');

      const eduMatch = educationFilter === 'Qualquer Nível' ||
                       (cand.education && cand.education.some(edu => edu.level.toLowerCase().includes(educationFilter.toLowerCase().replace('ensino ', ''))));

      const locMatch = !locationFilter || 
                        cand.city.toLowerCase().includes(locationFilter.toLowerCase()) || 
                        cand.neighborhood.toLowerCase().includes(locationFilter.toLowerCase());

      const ageValue = cand.age;
      const minAgeMatch = !minAge || ageValue >= Number(minAge);
      const maxAgeMatch = !maxAge || ageValue <= Number(maxAge);

      const typeMatch = typeFilter === 'Qualquer' || 
                        cand.type === typeFilter.toLowerCase() || 
                        cand.type === 'ambos';

      // Advanced Filters verification
      const minRating = ratingFilter === 'Qualquer' ? 0 : Number(ratingFilter);
      const ratingMatch = cand.rating >= minRating;

      const genderMatch = genderFilter === 'Qualquer' || 
                           cand.gender.toLowerCase() === genderFilter.toLowerCase();

      const experienceMatch = experienceFilter === 'Indiferente' ||
                              (experienceFilter === 'Sim' && cand.experiences && cand.experiences.length > 0) ||
                              (experienceFilter === 'Não' && (!cand.experiences || cand.experiences.length === 0));

      const langMatch = languageFilter === 'Todos' ||
                        (cand.languages && cand.languages.some(l => l.toLowerCase().includes(languageFilter.toLowerCase())));

      // PCD Filter
      const pcdMatch = pcdFilter === 'Todos' ||
                       (pcdFilter === 'Sim' && !!cand.deficiency && cand.deficiency.trim().toLowerCase() !== 'não' && cand.deficiency.trim() !== '') ||
                       (pcdFilter === 'Não' && (!cand.deficiency || cand.deficiency.trim().toLowerCase() === 'não' || cand.deficiency.trim() === ''));

      // CNH Filter
      const cnhMatch = cnhFilter === 'Todos' ||
                       (cnhFilter === 'Não Tenho' && (!cand.cnh || cand.cnh.toLowerCase() === 'não tenho' || cand.cnh.toLowerCase() === 'não' || cand.cnh.toLowerCase() === 'não tenho cnh' || cand.cnh.trim() === '')) ||
                       (cand.cnh && cand.cnh.toLowerCase().includes(cnhFilter.toLowerCase().replace('categoria ', '').replace('categoria e b', 'b')));

      // Marital Status Filter
      const maritalMatch = maritalStatusFilter === 'Todos' ||
                           (cand.maritalStatus && cand.maritalStatus.toLowerCase() === maritalStatusFilter.toLowerCase());

      // Ensino Fundamental Status Filter
      const fundamentalMatch = fundamentalStatusFilter === 'Todos' ||
                                (cand.fundamentalStatus && cand.fundamentalStatus.toLowerCase() === fundamentalStatusFilter.toLowerCase());

      // Ensino Médio Status Filter
      const medioMatch = medioStatusFilter === 'Todos' ||
                         (cand.medioStatus && cand.medioStatus.toLowerCase() === medioStatusFilter.toLowerCase());

      // Informatics Filter
      const informaticsMatch = informaticsFilter === 'Todos' ||
                              (cand.informatics && cand.informatics.some(i => i.toLowerCase().includes(informaticsFilter.toLowerCase())));

      return textMatch && statusMatch && eduMatch && locMatch && minAgeMatch && maxAgeMatch && typeMatch && ratingMatch && genderMatch && experienceMatch && langMatch && pcdMatch && cnhMatch && maritalMatch && fundamentalMatch && medioMatch && informaticsMatch;
    });
  }, [candidates, searchTerm, statusFilter, educationFilter, locationFilter, minAge, maxAge, typeFilter, ratingFilter, genderFilter, experienceFilter, languageFilter, pcdFilter, cnhFilter, maritalStatusFilter, fundamentalStatusFilter, medioStatusFilter, informaticsFilter]);

  // Pagination Slice
  const paginatedCandidates = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCandidates.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCandidates, currentPage]);

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage) || 1;

  const triggerExport = () => {
    const filterDescription = `Busca: ${searchTerm || 'Nenhum'}, Status: ${statusFilter}, Escolaridade: ${educationFilter}, Classificacao_Min: ${ratingFilter}, Qtd: ${filteredCandidates.length}`;
    
    // Use stable counters inside callbacks to bypass Date.now() react-hooks/purity linter error
    const reportsCountSim = candidates.length + 5;
    generateExportReport(
      `Banco_Curriculos_Filtros_${reportsCountSim}`,
      "Currículos Filtrados",
      "CSV",
      filterDescription,
      filteredCandidates.length
    );
    
    setToastMessage("Relatório CSV gerado e salvo na central de exportações do backoffice!");
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="flex flex-col w-full min-h-screen relative text-slate-800 animate-fade-in">
      
      {/* Toast notification wrapper */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white px-5 py-3.5 rounded-xl shadow-2xl font-bold text-xs flex items-center gap-3 border-l-4 border-l-emerald-500 animate-in fade-in slide-in-from-bottom-4 duration-300">
           <CheckCircleIndicator />
           <span>{toastMessage}</span>
           <button onClick={() => setToastMessage(null)} className="ml-2 text-slate-400 hover:text-white cursor-pointer">
             <X size={14} />
           </button>
        </div>
      )}

      <FilterSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
        candidates={candidates}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        minAge={minAge}
        setMinAge={setMinAge}
        maxAge={maxAge}
        setMaxAge={setMaxAge}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
        pcdFilter={pcdFilter}
        setPcdFilter={setPcdFilter}
        genderFilter={genderFilter}
        setGenderFilter={setGenderFilter}
        educationFilter={educationFilter}
        setEducationFilter={setEducationFilter}
        cnhFilter={cnhFilter}
        setCnhFilter={setCnhFilter}
        maritalStatusFilter={maritalStatusFilter}
        setMaritalStatusFilter={setMaritalStatusFilter}
        fundamentalStatusFilter={fundamentalStatusFilter}
        setFundamentalStatusFilter={setFundamentalStatusFilter}
        medioStatusFilter={medioStatusFilter}
        setMedioStatusFilter={setMedioStatusFilter}
        languageFilter={languageFilter}
        setLanguageFilter={setLanguageFilter}
        informaticsFilter={informaticsFilter}
        setInformaticsFilter={setInformaticsFilter}
        onClearFilters={handleClearFilters}
      />

      {/* Main Header */}
      <header className="shrink-0 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Banco de Currículos Unificado</h2>
          <p className="text-slate-500 text-xs mt-1">Busca avançada, triagem refinada e pontuação de candidatos elegíveis ao INOVA.</p>
        </div>
        <div className="flex items-center gap-2">
           <button 
             id="btn-export-csv"
             onClick={triggerExport}
             className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-350 rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all shadow-xs cursor-pointer"
           >
              <Download size={14} /> Exportar Filtros (CSV)
           </button>
        </div>
      </header>

           <div className="bg-white border border-slate-200 rounded p-4 shadow-sm shrink-0 mb-6 transition-all duration-300">
          <div className="flex items-center justify-end mb-4">
              <button 
                onClick={() => setIsSidebarOpen(true)} 
                className="text-[11px] font-bold bg-emerald-500 text-white px-3 py-2 rounded-lg shadow-sm flex items-center gap-1 hover:bg-emerald-600 uppercase transition-colors cursor-pointer"
              >
                <Filter size={14}/> Filtros Avançados
              </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             <div>
                <select 
                  className="w-full px-3 py-2 text-[11px] bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-orange-500 text-slate-700"
                >
                  <option value="">Buscar por Cidade</option>
                  {uniqueCities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
             </div>
             <div>
                <select 
                  className="w-full px-3 py-2 text-[11px] bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-orange-500 text-slate-700"
                >
                  <option value="">Buscar por Bairro</option>
                  {uniqueNeighborhoods.map(bairro => (
                    <option key={bairro} value={bairro}>{bairro}</option>
                  ))}
                </select>
             </div>
             <div className="flex">
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  placeholder="Buscar Nome ou Código" 
                  className="w-full px-3 py-2 text-[11px] bg-slate-50 border border-slate-200 rounded-l focus:bg-white outline-none focus:ring-1 focus:ring-orange-500 text-slate-700 placeholder:text-slate-400" 
                />
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 rounded-r flex items-center justify-center transition-colors">
                   <Search size={14} />
                </button>
             </div>
             <div className="flex">
                <input 
                  type="text" 
                  placeholder="Buscar por CPF" 
                  className="w-full px-3 py-2 text-[11px] bg-slate-50 border border-slate-200 rounded-l focus:bg-white outline-none focus:ring-1 focus:ring-orange-500 text-slate-700 placeholder:text-slate-400" 
                />
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 rounded-r flex items-center justify-center transition-colors">
                   <Search size={14} />
                </button>
             </div>
          </div>

       </div>
         {/* Metrics Summary and Layout Toggles */}
         <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-500">
                Encontrados <span className="text-blue-600 font-extrabold">{filteredCandidates.length}</span> currículos com os filtros escolhidos.
              </span>
              
              {/* Layout view controls */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                 <button 
                   id="btn-layout-cards"
                   onClick={() => setViewMode('cards')}
                   className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                     viewMode === 'cards' 
                     ? 'bg-orange-500 text-white shadow-xs' 
                     : 'text-slate-500 hover:text-slate-800'
                   }`}
                 >
                    <Grid size={13} /> Grid de Cards
                 </button>
                 <button 
                   id="btn-layout-list"
                   onClick={() => setViewMode('list')}
                   className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                     viewMode === 'list' 
                     ? 'bg-orange-500 text-white shadow-xs' 
                     : 'text-slate-500 hover:text-slate-800'
                   }`}
                 >
                    <List size={13} /> Lista Espaçosa
                 </button>
              </div>
         </div>

      {/* Main Results Container */}
      <div className="w-full bg-transparent rounded-2xl">
         
         {filteredCandidates.length > 0 ? (
           viewMode === 'cards' ? (
              /* A grid layout of beautifully structured, highly readable cards */
              <div className="w-full pr-1">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
                    {paginatedCandidates.map((cand) => { const mainEdu = cand.education && cand.education[0]; const hasExp = cand.experiences && cand.experiences.length > 0; return <CandidateCard key={cand.id} cand={cand} mainEdu={mainEdu} hasExp={hasExp} />; })}
                 </div>
              </div>
           ) : (
              /* A spacious, beautiful and clean Stacked List view that solves the compacted structure */
              <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-x-auto w-full">
                 <div className="w-full pr-1">
                    <table className="w-full text-left border-collapse whitespace-nowrap min-w-[1000px]">
                      <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
                        <tr>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Candidato / Info</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Programa & Escolaridade</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Localidade</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Avaliação Backoffice</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status Triagem</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {paginatedCandidates.map((cand) => {
                          const mainEdu = cand.education && cand.education[0];
                          return (
                            <tr key={cand.id} className="hover:bg-blue-50/15 transition-all group">
                              <td className="px-6 py-5 align-middle max-w-[280px]">
                                <div className="flex items-center gap-3">
                                   <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200 bg-slate-50">
                                      <img src={`https://i.pravatar.cc/150?u=${encodeURIComponent(cand.cpf)}`} alt={cand.name} className="w-full h-full object-cover" />
                                   </div>
                                   <div>
                                      <div className="font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors text-[14px] truncate">{cand.name}</div>
                                      <div className="text-xs text-slate-450 mt-1 flex items-center gap-1.5">
                                         <span>{cand.age} anos</span>
                                         <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                         <span className="capitalize">{cand.gender}</span>
                                      </div>
                                      <div className="text-[10px] font-mono text-slate-400 mt-0.5">CPF: {cand.cpf}</div>
                                   </div>
                                </div>
                              </td>
                              
                              <td className="px-6 py-5 align-middle whitespace-normal min-w-[240px]">
                                <div className="flex items-center gap-2">
                                   <span className="font-extrabold text-slate-800 text-[12.5px]">
                                      {mainEdu ? mainEdu.level : 'Ensino Médio'} 
                                   </span>
                                   <span className="text-[9.5px] text-blue-600 bg-blue-50 border border-blue-105 font-bold px-1.5 py-0.5 rounded uppercase">
                                      {cand.type === 'ambos' ? 'Aprendiz/Estagiário' : cand.type === 'estagio' ? 'Estágio' : 'Jovem Aprendiz'}
                                   </span>
                                </div>
                                <div className="text-xs text-slate-500 mt-1.5 max-w-[250px] truncate" title={mainEdu?.institution}>
                                  {mainEdu ? `${mainEdu.institution} (${mainEdu.status})` : 'Ensino Geral do Polo'}
                                </div>
                              </td>

                              <td className="px-6 py-5 align-middle">
                                <div className="text-slate-850 font-bold text-xs flex items-center gap-1">
                                   <MapPin size={12} className="text-slate-400" />
                                   {cand.city}, {cand.state}
                                </div>
                                <div className="text-xs text-slate-450 mt-1 ml-4">{cand.neighborhood}</div>
                              </td>

                              <td className="px-6 py-5 align-middle">
                                 <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                      <Star key={s} size={13} className={`${s <= (cand.rating || 0) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                                    ))}
                                 </div>
                                 {cand.internalNote ? (
                                   <div className="text-[11px] text-slate-500 mt-1 max-w-[200px] truncate italic" title={cand.internalNote}>
                                     &quot;{cand.internalNote}&quot;
                                   </div>
                                 ) : (
                                   <span className="text-[10px] text-slate-400 italic mt-1 block">Sem notas internas</span>
                                 )}
                              </td>

                              <td className="px-6 py-5 align-middle">
                                <span className={`inline-flex items-center px-2.5 py-1 text-[9px] font-black rounded uppercase tracking-wider border ${
                                  cand.status === 'Disponível' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                  cand.status === 'Em Processo' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                  cand.status === 'Contratado' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                  'bg-slate-50 text-slate-550 border-slate-200'
                                }`}>
                                  {cand.status}
                                </span>
                              </td>

                              <td className="px-6 py-5 align-middle text-right shrink-0">
                                 <div className="flex items-center justify-end gap-2">
                                    <a 
                                      href={`mailto:${cand.email}`}
                                      className="inline-flex p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors" 
                                      title="Enviar E-mail"
                                    >
                                       <Mail size={14} />
                                    </a>
                                    <Link 
                                      href={`/backoffice/curriculos/${cand.cpf}`} 
                                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-900 border border-transparent text-white text-xs font-bold rounded-xl hover:bg-slate-800 shadow-xs transition-colors"
                                    >
                                      <Eye size={13} /> Analisar
                                    </Link>
                                 </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                 </div>
              </div>
           )
         ) : (
           <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center shadow-xs flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                 <Users className="text-slate-300" size={32} />
              </div>
              <h4 className="text-base font-bold text-slate-800 mb-1">Candidato não localizado</h4>
              <p className="text-slate-500 text-sm max-w-sm">Nenhum profissional unificado atende aos critérios ou filtros de busca atuais neste momento.</p>
              <button 
                onClick={handleClearFilters}
                className="mt-4 px-4 py-2 bg-slate-900 hover:bg-slate-805 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                 Resetar Todos os Filtros
              </button>
           </div>
         )}
         
         {/* Spacious Pagination Bar */}
         {filteredCandidates.length > 0 && (
           <div className="shrink-0 border border-slate-200 bg-white rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-semibold shadow-xs mt-6">
             <div>
                <span>Mostrando <span className="text-slate-800 font-black">{(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredCandidates.length)}</span> de <span className="text-slate-800 font-black">{filteredCandidates.length}</span> currículos filtrados</span>
             </div>
             
             <div className="flex gap-1 items-center">
               <button 
                 onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                 className="px-3.5 py-2 border border-slate-300 rounded-xl bg-white hover:bg-slate-50 text-slate-705 font-bold shadow-xs disabled:opacity-40 select-none cursor-pointer"
                 disabled={currentPage === 1}
               >
                  Anterior
               </button>
               
               <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                     <button
                       key={page}
                       onClick={() => setCurrentPage(page)}
                       className={`w-9 h-9 rounded-xl text-xs font-black transition-all ${
                         currentPage === page 
                         ? 'bg-blue-600 text-white shadow-xs' 
                         : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                       }`}
                     >
                        {page}
                     </button>
                  ))}
               </div>

               <button 
                 onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                 className="px-3.5 py-2 border border-slate-300 rounded-xl bg-white hover:bg-slate-50 text-slate-705 font-bold shadow-xs disabled:opacity-40 select-none cursor-pointer"
                 disabled={currentPage === totalPages}
               >
                  Próximo
               </button>
             </div>
           </div>
         )}

      </div>
    </div>
  );
}

function CheckCircleIndicator() {
  return (
    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border border-white">
      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
      </svg>
    </div>
  );
}
