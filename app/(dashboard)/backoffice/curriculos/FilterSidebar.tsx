'use client';

import React, { useMemo } from 'react';
import { Home, Star, ChevronDown, RotateCcw, X, Award, Check } from 'lucide-react';
import { Candidate } from '@/lib/db';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  candidates?: Candidate[];

  // Filter States
  statusFilter: string;
  setStatusFilter: (v: string) => void;

  minAge: string;
  setMinAge: (v: string) => void;

  maxAge: string;
  setMaxAge: (v: string) => void;

  ratingFilter: string;
  setRatingFilter: (v: string) => void;

  pcdFilter: string;
  setPcdFilter: (v: string) => void;

  genderFilter: string;
  setGenderFilter: (v: string) => void;

  educationFilter: string;
  setEducationFilter: (v: string) => void;

  cnhFilter: string;
  setCnhFilter: (v: string) => void;

  maritalStatusFilter: string;
  setMaritalStatusFilter: (v: string) => void;

  fundamentalStatusFilter: string;
  setFundamentalStatusFilter: (v: string) => void;

  medioStatusFilter: string;
  setMedioStatusFilter: (v: string) => void;

  languageFilter: string;
  setLanguageFilter: (v: string) => void;

  informaticsFilter: string;
  setInformaticsFilter: (v: string) => void;

  onClearFilters: () => void;
}

export function FilterSidebar({
  isOpen,
  onClose,
  candidates = [],
  statusFilter,
  setStatusFilter,
  minAge,
  setMinAge,
  maxAge,
  setMaxAge,
  ratingFilter,
  setRatingFilter,
  pcdFilter,
  setPcdFilter,
  genderFilter,
  setGenderFilter,
  educationFilter,
  setEducationFilter,
  cnhFilter,
  setCnhFilter,
  maritalStatusFilter,
  setMaritalStatusFilter,
  fundamentalStatusFilter,
  setFundamentalStatusFilter,
  medioStatusFilter,
  setMedioStatusFilter,
  languageFilter,
  setLanguageFilter,
  informaticsFilter,
  setInformaticsFilter,
  onClearFilters,
}: FilterSidebarProps) {

  // Dynamic Count Calculations based on real list data
  const pcdCounts = useMemo(() => {
    let yes = 0;
    let no = 0;
    candidates.forEach(cand => {
      const isPcd = !!cand.deficiency && cand.deficiency.trim().toLowerCase() !== 'não' && cand.deficiency.trim() !== '';
      if (isPcd) yes++;
      else no++;
    });
    return { Sim: yes, Não: no };
  }, [candidates]);

  const educationCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const levels = [
      "Ensino Profissionalizante",
      "Ensino Fundamental",
      "Ensino Fundamental EJA",
      "Ensino Médio",
      "Ensino Médio EJA",
      "Técnico",
      "Pós-Técnico",
      "Ensino Superior",
      "Pós-Graduação",
      "Mestrado",
      "Doutorado"
    ];
    levels.forEach(lvl => {
      counts[lvl] = candidates.filter(cand => 
        cand.education && cand.education.some(edu => edu.level.toLowerCase().includes(lvl.toLowerCase().replace('ensino ', '')))
      ).length;
    });
    return counts;
  }, [candidates]);

  const cnhCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const categories = [
      "Autorização para Conduzir Ciclomotor (ACC)",
      "Categoria A",
      "Categoria A e B",
      "Categoria B",
      "Categoria D",
      "Categoria E",
      "Não Tenho"
    ];
    categories.forEach(cat => {
      if (cat === "Não Tenho") {
        counts[cat] = candidates.filter(cand => !cand.cnh || cand.cnh.toLowerCase() === 'não tenho' || cand.cnh.toLowerCase() === 'não' || cand.cnh.trim() === '').length;
      } else {
        const simpleCat = cat.replace('Categoria ', '');
        counts[cat] = candidates.filter(cand => cand.cnh && cand.cnh.toLowerCase().includes(simpleCat.toLowerCase())).length;
      }
    });
    return counts;
  }, [candidates]);

  const maritalCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const statuses = ["Casado(a)", "Divorciado(a)", "Solteiro(a)", "Viuvo(a)"];
    statuses.forEach(st => {
      counts[st] = candidates.filter(cand => cand.maritalStatus && cand.maritalStatus.toLowerCase() === st.toLowerCase()).length;
    });
    return counts;
  }, [candidates]);

  const fundamentalCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const statuses = ["Completo", "Incompleto Trancado", "Incompleto Cursando"];
    statuses.forEach(st => {
      counts[st] = candidates.filter(cand => cand.fundamentalStatus && cand.fundamentalStatus.toLowerCase() === st.toLowerCase()).length;
    });
    return counts;
  }, [candidates]);

  const medioCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const statuses = ["Completo", "Incompleto Trancado", "Incompleto Cursando"];
    statuses.forEach(st => {
      counts[st] = candidates.filter(cand => cand.medioStatus && cand.medioStatus.toLowerCase() === st.toLowerCase()).length;
    });
    return counts;
  }, [candidates]);

  const languageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const langs = ["Inglês", "Espanhol", "Francês", "Italiano", "Outros"];
    langs.forEach(lang => {
      if (lang === "Outros") {
        counts[lang] = candidates.filter(cand => cand.languages && cand.languages.some(l => !["inglês", "espanhol", "francês", "italiano"].includes(l.toLowerCase()))).length;
      } else {
        counts[lang] = candidates.filter(cand => cand.languages && cand.languages.some(l => l.toLowerCase() === lang.toLowerCase())).length;
      }
    });
    return counts;
  }, [candidates]);

  const informaticsCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const infs = ["Word", "Excel", "PowerPoint", "Outros"];
    infs.forEach(inf => {
      if (inf === "Outros") {
        counts[inf] = candidates.filter(cand => cand.informatics && cand.informatics.some(i => !["word", "excel", "powerpoint"].includes(i.toLowerCase()))).length;
      } else {
        counts[inf] = candidates.filter(cand => cand.informatics && cand.informatics.some(i => i.toLowerCase() === inf.toLowerCase())).length;
      }
    });
    return counts;
  }, [candidates]);

  // Handle Double Slider logic for candidate Age (14 - 70)
  const currentMinAge = Number(minAge || '14');
  const currentMaxAge = Number(maxAge || '70');

  const formattedMinAge = currentMinAge;
  const formattedMaxAge = currentMaxAge;

  const currentMinStars = ratingFilter === 'Qualquer' ? 1 : Number(ratingFilter);

  return (
    <>
      {/* Dark Overlay with smooth fade-in */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-[90] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={onClose}
      />
      
      {/* Sliding Filter Sidebar Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[340px] sm:w-[410px] bg-[#03090b] border-l border-slate-800/60 z-[100] transform transition-transform duration-300 ease-out flex flex-col`}
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}
      >
        {/* Sticky Header */}
        <div className="p-5 border-b border-slate-900 bg-[#040e11] shrink-y flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose}
              className="flex items-center gap-1.5 text-orange-500 hover:text-orange-400 text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Home size={15} className="fill-orange-500" /> Início
            </button>
            <span className="text-slate-500 text-xs">/</span>
            <span className="text-slate-300 text-[11px] font-bold uppercase tracking-wider">Filtros Avançados</span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={onClearFilters}
              title="Limpar todos os filtros"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-orange-500/10 border border-orange-500/20 text-orange-400 hover:bg-orange-500 hover:text-[#03090b] transition-all cursor-pointer"
            >
              <RotateCcw size={11} /> Limpar
            </button>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-900/60 border border-slate-800/40 hover:border-slate-700/60 transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>
        
        {/* Overflowing Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-7 custom-sidebar-scroll select-none">
          
          {/* Disponibilidade / Status Filter */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Status / Disponibilidade</label>
            <div className="relative">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-[#08171d] text-slate-200 text-xs px-3.5 py-3 rounded-xl border border-slate-800/70 focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/35 outline-none font-semibold appearance-none cursor-pointer pr-10"
              >
                <option value="Todos os Status">Todos os Status</option>
                <option value="Ativos e Disponíveis">Disponível</option>
                <option value="Em Processo Seletivo">Em Processo</option>
                <option value="Contratados">Contratado</option>
                <option value="Incompleto">Incompleto</option>
              </select>
              <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Idade Candidato Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Idade do Candidato</label>
              <span className="text-[11px] font-black text-orange-500 bg-orange-500/15 border border-orange-500/20 px-2 py-0.5 rounded-md">
                {formattedMinAge} a {formattedMaxAge} <span className="text-[9px] font-bold">anos</span>
              </span>
            </div>
            
            <div className="space-y-4 px-1 pt-2">
              <div className="relative w-full h-1.5 bg-slate-900 rounded-full">
                {/* Visual Active Track */}
                <div 
                  className="absolute h-full bg-orange-500 rounded-full"
                  style={{
                    left: `${((currentMinAge - 14) / 56) * 100}%`,
                    right: `${100 - ((currentMaxAge - 14) / 56) * 100}%`
                  }}
                />
                
                {/* Overlapping Input sliders */}
                <input 
                  type="range" 
                  min="14" 
                  max="70" 
                  value={currentMinAge} 
                  onChange={(e) => {
                    const val = Math.min(Number(e.target.value), currentMaxAge);
                    setMinAge(String(val));
                  }}
                  className="absolute w-full appearance-none -top-1.5 left-0 right-0 h-4 bg-transparent cursor-pointer pointer-events-auto z-10 accent-orange-500"
                  style={{ WebkitAppearance: 'none' }}
                />
                <input 
                  type="range" 
                  min="14" 
                  max="70" 
                  value={currentMaxAge} 
                  onChange={(e) => {
                    const val = Math.max(Number(e.target.value), currentMinAge);
                    setMaxAge(String(val));
                  }}
                  className="absolute w-full appearance-none -top-1.5 left-0 right-0 h-4 bg-transparent cursor-pointer pointer-events-auto z-20 accent-orange-500"
                  style={{ WebkitAppearance: 'none' }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                <span>14 anos</span>
                <span>70 anos</span>
              </div>
            </div>
          </div>

          {/* Filtro Avaliação Estrelas */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Avaliação Mínima</label>
              <span className="text-[11px] font-black text-orange-500 bg-orange-500/15 border border-orange-500/20 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                {currentMinStars} <Star size={11} className="fill-orange-400 text-orange-400" /> ou mais
              </span>
            </div>

            <div className="flex items-center gap-1.5 pt-1.5">
              {[1, 2, 3, 4, 5].map((star) => {
                const isSelected = ratingFilter === 'Qualquer' ? star === 1 : Number(ratingFilter) === star;
                const isHighlighted = ratingFilter === 'Qualquer' ? star === 1 : Number(ratingFilter) >= star;
                return (
                  <button
                    key={star}
                    onClick={() => setRatingFilter(star === 1 && ratingFilter === '1' ? 'Qualquer' : String(star))}
                    className={`flex-1 py-1.5 rounded-lg border flex flex-col items-center justify-center gap-0.5 transition-all text-xs font-bold ${
                      isSelected 
                        ? 'bg-orange-500 border-orange-500 text-[#03090b]' 
                        : isHighlighted
                          ? 'bg-[#0f2127] border-orange-500/30 text-orange-400 hover:border-orange-500/50' 
                          : 'bg-[#061216] border-slate-800/80 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>{star}</span>
                    <Star size={11} className={`${isHighlighted ? 'fill-orange-400 text-orange-400' : 'text-slate-500'}`} />
                  </button>
                );
              })}
            </div>
            <button 
              onClick={() => setRatingFilter('Qualquer')}
              className={`w-full py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg border transition-all ${
                ratingFilter === 'Qualquer'
                  ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
                  : 'bg-transparent border-slate-800/60 text-slate-500 hover:text-slate-400 hover:border-slate-700/80'
              }`}
            >
              Ver Qualquer Classificação
            </button>
          </div>

          {/* Filtro PCD ou deficiência */}
          <div className="space-y-2.5">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">PCD ou Deficiência</label>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: 'PCD Sim', value: 'Sim', count: pcdCounts.Sim },
                { label: 'Não PCD', value: 'Não', count: pcdCounts.Não },
              ].map((opt) => {
                const isSelected = pcdFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setPcdFilter(pcdFilter === opt.value ? 'Todos' : opt.value)}
                    className={`p-3 rounded-xl border flex flex-col text-left transition-all relative overflow-hidden group ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500 text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.1)]' 
                        : 'bg-[#061216] border-slate-800/80 hover:border-slate-700/80'
                    }`}
                  >
                    <span className={`text-[11px] font-black ${isSelected ? 'text-orange-400' : 'text-slate-200'}`}>{opt.value}</span>
                    <span className="text-[10px] font-bold text-slate-400 mt-1">
                      {opt.count} <span className="text-[8px] font-bold opacity-70">cands</span>
                    </span>
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-3.5 h-3.5 rounded-full bg-orange-500 flex items-center justify-center text-[#03090b]">
                        <Check size={8} className="stroke-[4px]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtrar Gênero */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Gênero</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Todos', value: 'Qualquer' },
                { label: 'Fem', value: 'Feminino' },
                { label: 'Masc', value: 'Masculino' },
              ].map((opt) => {
                const isSelected = genderFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setGenderFilter(opt.value)}
                    className={`py-2 px-1 rounded-xl border font-bold text-xs transition-all ${
                      isSelected 
                        ? 'bg-orange-500 border-orange-500 text-[#03090b]' 
                        : 'bg-[#061216] border-slate-800/80 text-slate-400 hover:border-slate-700/85'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escolaridade Checklist */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Nível de Escolaridade</label>
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 select-none custom-sidebar-scroll">
              {[
                { label: "Ensino Profissionalizante", id: "Ensino Profissionalizante" },
                { label: "Ensino Fundamental", id: "Ensino Fundamental" },
                { label: "Ensino Fundamental EJA", id: "Ensino Fundamental EJA" },
                { label: "Ensino Médio", id: "Ensino Médio" },
                { label: "Ensino Médio EJA", id: "Ensino Médio EJA" },
                { label: "Técnico", id: "Técnico" },
                { label: "Pós-Técnico", id: "Pós-Técnico" },
                { label: "Ensino Superior", id: "Ensino Superior" },
                { label: "Pós-Graduação", id: "Pós-Graduação" },
                { label: "Mestrado", id: "Mestrado" },
                { label: "Doutorado", id: "Doutorado" },
              ].map((lvl) => {
                const isSelected = educationFilter === lvl.label;
                const count = educationCounts[lvl.label] || 0;
                return (
                  <label 
                    key={lvl.label}
                    onClick={() => setEducationFilter(educationFilter === lvl.label ? 'Qualquer Nível' : lvl.label)}
                    className={`flex items-center justify-between p-2 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${isSelected ? 'border-orange-500 bg-orange-500 text-[#03090b]' : 'border-slate-600'}`}>
                        {isSelected && <Check size={8} className="stroke-[4px]" />}
                      </div>
                      <span>{lvl.label}</span>
                    </div>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold ${isSelected ? 'bg-orange-500/20 text-orange-300' : 'bg-slate-900/60 text-slate-400'}`}>
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Filtro CNH */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Habilitação (CNH)</label>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 custom-sidebar-scroll">
              {[
                "Autorização para Conduzir Ciclomotor (ACC)",
                "Categoria A",
                "Categoria A e B",
                "Categoria B",
                "Categoria D",
                "Categoria E",
                "Não Tenho"
              ].map((catName) => {
                const isSelected = cnhFilter === catName;
                const count = cnhCounts[catName] || 0;
                return (
                  <label 
                    key={catName}
                    onClick={() => setCnhFilter(cnhFilter === catName ? 'Todos' : catName)}
                    className={`flex items-center justify-between p-2 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${isSelected ? 'border-orange-500 bg-orange-500 text-[#03090b]' : 'border-slate-600'}`}>
                        {isSelected && <Check size={8} className="stroke-[4px]" />}
                      </div>
                      <span>{catName}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold bg-slate-900/60 text-slate-400">
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Filtro Estado Civil */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Estado Civil</label>
            <div className="grid grid-cols-2 gap-2">
              {["Casado(a)", "Divorciado(a)", "Solteiro(a)", "Viuvo(a)"].map((st) => {
                const isSelected = maritalStatusFilter === st;
                const count = maritalCounts[st] || 0;
                return (
                  <button
                    key={st}
                    onClick={() => setMaritalStatusFilter(maritalStatusFilter === st ? 'Todos' : st)}
                    className={`p-2.5 rounded-xl border flex flex-col items-start transition-all relative ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <span className="text-[11px]">{st}</span>
                    <span className="text-[9px] text-slate-400 font-bold mt-1">{count} cands</span>
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-orange-500 flex items-center justify-center text-[#03090b]">
                        <Check size={8} className="stroke-[4px]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtro Ensino Fundamental Status */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Status Ensino Fundamental</label>
            <div className="space-y-1.5">
              {["Completo", "Incompleto Trancado", "Incompleto Cursando"].map((st) => {
                const isSelected = fundamentalStatusFilter === st;
                const count = fundamentalCounts[st] || 0;
                return (
                  <label 
                    key={st}
                    onClick={() => setFundamentalStatusFilter(fundamentalStatusFilter === st ? 'Todos' : st)}
                    className={`flex items-center justify-between p-2 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${isSelected ? 'border-orange-500 bg-orange-500 text-[#03090b]' : 'border-slate-600'}`}>
                        {isSelected && <Check size={8} className="stroke-[4px]" />}
                      </div>
                      <span>{st}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold bg-slate-900/60 text-slate-400">
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Filtro Ensino Médio Status */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Status Ensino Médio</label>
            <div className="space-y-1.5">
              {["Completo", "Incompleto Trancado", "Incompleto Cursando"].map((st) => {
                const isSelected = medioStatusFilter === st;
                const count = medioCounts[st] || 0;
                return (
                  <label 
                    key={st}
                    onClick={() => setMedioStatusFilter(medioStatusFilter === st ? 'Todos' : st)}
                    className={`flex items-center justify-between p-2 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${isSelected ? 'border-orange-500 bg-orange-500 text-[#03090b]' : 'border-slate-600'}`}>
                        {isSelected && <Check size={8} className="stroke-[4px]" />}
                      </div>
                      <span>{st}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold bg-slate-900/60 text-slate-400">
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Filtro Idiomas */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Curso de Idiomas</label>
            <div className="space-y-1.5">
              {[
                { label: "Inglês", flag: "🇬🇧" },
                { label: "Espanhol", flag: "🇪🇸" },
                { label: "Francês", flag: "🇫🇷" },
                { label: "Italiano", flag: "🇮🇹" },
                { label: "Outros", flag: "🏳️" }
              ].map((langObj) => {
                const isSelected = languageFilter.toLowerCase() === langObj.label.toLowerCase();
                const count = languageCounts[langObj.label] || 0;
                return (
                  <label 
                    key={langObj.label}
                    onClick={() => setLanguageFilter(languageFilter.toLowerCase() === langObj.label.toLowerCase() ? 'Todos' : langObj.label)}
                    className={`flex items-center justify-between p-2 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{langObj.flag}</span>
                      <span>{langObj.label}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold bg-slate-900/60 text-slate-400">
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Filtros Cursos Informática */}
          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-900 pb-2">Curso de Informática</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Word", letter: "W", color: "bg-blue-600" },
                { label: "Excel", letter: "X", color: "bg-emerald-600" },
                { label: "PowerPoint", letter: "P", color: "bg-orange-600" },
                { label: "Outros", letter: "O", color: "bg-slate-600" }
              ].map((infObj) => {
                const isSelected = informaticsFilter.toLowerCase() === infObj.label.toLowerCase();
                const count = informaticsCounts[infObj.label] || 0;
                return (
                  <button
                    key={infObj.label}
                    onClick={() => setInformaticsFilter(informaticsFilter.toLowerCase() === infObj.label.toLowerCase() ? 'Todos' : infObj.label)}
                    className={`p-2 rounded-xl border flex flex-col items-start transition-all relative ${
                      isSelected 
                        ? 'bg-orange-500/10 border-orange-500/80 text-orange-400 font-extrabold shadow-sm' 
                        : 'bg-[#040c0f] border-slate-900 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 ${infObj.color} rounded flex items-center justify-center text-white font-black text-[9px]`}>
                        {infObj.letter}
                      </div>
                      <span className="text-[11px] font-bold">{infObj.label}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-bold mt-1.5">{count} cands</span>
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-3.5 h-3.5 rounded-full bg-orange-500 flex items-center justify-center text-[#03090b]">
                        <Check size={8} className="stroke-[4px]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Backoffice Dynamic Course search simulation helper / indicators */}
          <div className="pt-4 border-t border-slate-900 space-y-3">
            <div className="flex items-center gap-1.5 text-orange-500 text-[10px] font-black uppercase tracking-wider">
              <Award size={13} />
              <span>Cursos e Especializações</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              O sistema sincroniza as palavras-chave do perfil acadêmico de forma automatizada sobre os currículos ativos. Use a caixa de texto de busca principal para buscar livremente por cursos superiores e pós-graduações exatas (Ex: <strong>Ciência da Computação</strong>, <strong>Administração</strong>).
            </p>
          </div>

          <div className="h-12" />
        </div>

        {/* Sticky Action Footer */}
        <div className="p-4 bg-[#040e11] border-t border-slate-900/80 shrink-y grid grid-cols-2 gap-3 pb-8">
          <button 
            onClick={onClearFilters}
            className="w-full py-3 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/40 text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
          >
            Limpar Tudo
          </button>
          <button 
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-orange-500 text-[#03090b] hover:bg-orange-400 font-black text-xs uppercase tracking-widest transition-all shadow-lg active:scale-98 cursor-pointer"
          >
            Ver Resultados
          </button>
        </div>
      </div>
    </>
  );
}
