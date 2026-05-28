'use client';

import { 
  FileSignature, 
  Search, 
  Filter, 
  AlertCircle, 
  CheckCircle2, 
  X, 
  Clock, 
  Calendar, 
  DollarSign, 
  ShieldAlert, 
  Briefcase, 
  User, 
  GraduationCap,
  Building2,
  Info
} from "lucide-react";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { 
  getContracts, 
  getCompanies, 
  getCandidates, 
  getVacancies, 
  signContract, 
  Contract, 
  Company, 
  Candidate, 
  Vacancy 
} from "@/lib/db";

export default function EmpresaContratosPage() {
  const [contracts, setContracts] = useState<Contract[]>(() => {
    if (typeof window === 'undefined') return [];
    return getContracts();
  });
  const [companies, setCompanies] = useState<Company[]>(() => {
    if (typeof window === 'undefined') return [];
    return getCompanies();
  });
  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    if (typeof window === 'undefined') return [];
    return getCandidates();
  });
  const [vacancies, setVacancies] = useState<Vacancy[]>(() => {
    if (typeof window === 'undefined') return [];
    return getVacancies();
  });

  // Simulated Session State - Allow user to switch between companies to view and sign agreements!
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('comp-1');

  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos os Status');
  const [typeFilter, setTypeFilter] = useState('Todos os Tipos');

  // Detail Modal State
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  
  // Custom Signature States
  const [representativeName, setRepresentativeName] = useState('');
  const [signatureError, setSignatureError] = useState('');
  const [signatureSuccess, setSignatureSuccess] = useState(false);

  // Load database structures
  const loadData = () => {
    setContracts(getContracts());
    setCompanies(getCompanies());
    setCandidates(getCandidates());
    setVacancies(getVacancies());
  };

  useEffect(() => {
    window.addEventListener('inova_db_updated', loadData);
    return () => {
      window.removeEventListener('inova_db_updated', loadData);
    };
  }, []);

  // Filter contracts based on company and query criteria
  const activeCompany = companies.find(c => c.id === selectedCompanyId) || companies[0];

  const filteredContracts = contracts.filter(c => {
    const matchesCompany = c.companyId === selectedCompanyId;
    
    const matchesSearch = 
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidateCpf.includes(searchTerm);
    
    const matchesStatus = 
      statusFilter === 'Todos os Status' ||
      (statusFilter === 'Aguardando Assinatura' && !c.signedByCompany && c.status === 'Aguardando Assinaturas') ||
      (statusFilter === 'Assinado por Nós' && c.signedByCompany) ||
      (statusFilter === 'Ativo / Registrado' && c.status === 'Ativo') ||
      (statusFilter === 'Encerrado' && c.status === 'Encerrado');

    const matchesType =
      typeFilter === 'Todos os Tipos' ||
      (typeFilter === 'Estágio (TCE)' && c.type === 'TCE') ||
      (typeFilter === 'Jovem Aprendiz (TCR)' && c.type === 'TCR');

    return matchesCompany && matchesSearch && matchesStatus && matchesType;
  });

  // Calculate metrics
  const totalCount = contracts.filter(c => c.companyId === selectedCompanyId).length;
  const pendingByUsCount = contracts.filter(c => c.companyId === selectedCompanyId && !c.signedByCompany && c.status === 'Aguardando Assinaturas').length;
  const activeCount = contracts.filter(c => c.companyId === selectedCompanyId && c.status === 'Ativo').length;
  const closedCount = contracts.filter(c => c.companyId === selectedCompanyId && c.status === 'Encerrado').length;

  const handleSimulateCompanySignature = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContract) return;

    if (!representativeName.trim()) {
      setSignatureError('Por favor, informe o nome do signatário autorizado.');
      return;
    }

    try {
      setSignatureError('');
      // Sign on behalf of the company
      const updated = signContract(selectedContract.id, 'company');
      if (updated) {
        setSignatureSuccess(true);
        setTimeout(() => {
          setSignatureSuccess(false);
          setRepresentativeName('');
          // Update details modal model
          setSelectedContract(updated);
          loadData();
        }, 1500);
      }
    } catch (err: any) {
      setSignatureError('Ocorreu um erro no portal de assinaturas digitais.');
    }
  };

  const getStatusBadge = (status: Contract['status'], c: Contract) => {
    if (status === 'Aguardando Assinaturas') {
      if (!c.signedByCompany) {
        return (
          <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200">
            Aguardando Nossa Assinatura
          </span>
        );
      }
      return (
        <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100">
          Nós Assinamos / Pendente Outros
        </span>
      );
    }
    
    if (status === 'Ativo') {
      return (
        <span className="inline-flex items-center px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">
          Ativo / Registrado
        </span>
      );
    }
    
    if (status === 'Encerrado') {
      return (
        <span className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded uppercase tracking-wider border border-slate-200">
          Encerrado
        </span>
      );
    }
    
    return null;
  };

  return (
    <div className="flex flex-col h-full w-full">
      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Contratos e Documentos (TCE)</h2>
          <p className="text-slate-500 text-sm mt-1">
            Gere assinaturas digitais oficiais nos convênios e termos com estagiários e aprendizes intermediados pelo INOVA.
          </p>
        </div>
        
        {/* Simulated Company Switcher */}
        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-xs flex items-center gap-3">
          <div className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Building2 size={14} className="text-blue-600" />
            <span>Empresa Simular:</span>
          </div>
          <select 
            value={selectedCompanyId}
            onChange={(e) => {
              setSelectedCompanyId(e.target.value);
              setSelectedContract(null);
            }}
            className="text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white"
          >
            {companies.map(comp => (
              <option key={comp.id} value={comp.id}>
                {comp.name} ({comp.id})
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 shrink-0">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total de Contratos</p>
          <p className="text-2xl font-black text-slate-900">{totalCount}</p>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">Vinculados à {activeCompany?.name}</p>
        </div>
        
        <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm bg-amber-50/20">
          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1">Pendentes de Assinatura</p>
          <p className="text-2xl font-black text-amber-700">{pendingByUsCount}</p>
          <p className="text-[10px] text-amber-600 mt-1 font-semibold flex items-center gap-1">
            <Clock size={11} /> Nossos representantes
          </p>
        </div>

        <div className="bg-white border border-emerald-200 rounded-xl p-4 shadow-sm bg-emerald-50/20">
          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1 font-semibold">Contratos Ativos</p>
          <p className="text-2xl font-black text-emerald-700">{activeCount}</p>
          <p className="text-[10px] text-emerald-600 mt-1 font-medium">Vínculos jurídicos homologados</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Encerrados / Rescindidos</p>
          <p className="text-2xl font-black text-slate-850">{closedCount}</p>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">Estágios concluídos</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm shrink-0 mb-4 flex flex-wrap gap-4 items-end">
         <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Filtrar por Estudante</label>
            <div className="relative">
               <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
               <input 
                 type="text" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 placeholder="Digite o nome, CPF ou código do contrato..." 
                 className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" 
               />
            </div>
         </div>
         
         <div className="w-52">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status Documental</label>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
               <option>Todos os Status</option>
               <option>Aguardando Assinatura</option>
               <option>Assinado por Nós</option>
               <option>Ativo / Registrado</option>
               <option>Encerrado</option>
            </select>
         </div>

         <div className="w-48">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tipo de Vínculo</label>
            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none"
            >
               <option>Todos os Tipos</option>
               <option>Estágio (TCE)</option>
               <option>Jovem Aprendiz (TCR)</option>
            </select>
         </div>
      </div>

      {/* Contracts Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[850px]">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider w-24">Código Doc</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Candidato / Estudante</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Vigência</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Bolsa e Seguro</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status das Vias</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredContracts.length > 0 ? (
                filteredContracts.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70 transition-colors group">
                    <td className="px-5 py-4 font-mono text-slate-600 text-xs font-semibold">{c.id}</td>
                    <td className="px-5 py-4 whitespace-normal min-w-[280px]">
                      <div className="font-bold text-slate-800 text-xs mb-0.5">{c.candidateName}</div>
                      <div className="text-[10px] text-slate-500">CPF: {c.candidateCpf}</div>
                      {c.vacancyTitle && (
                        <div className="text-[10px] text-slate-500 font-semibold mt-1 flex items-center gap-1">
                          <Briefcase size={12} className="text-slate-400" /> Vaga: {c.vacancyTitle}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      <div className="font-medium">{c.startDate} a {c.endDate}</div>
                      <div className="text-[10px] text-slate-400 font-semibold mt-0.5">{c.durationMonths} meses ({c.type === 'TCE' ? 'Estágio' : 'Aprendiz'})</div>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      <div className="font-bold text-blue-600">{c.stipend || "R$ 1.200,00"}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5 font-semibold">Previsul AP-{c.insurancePolicy?.slice(-6) || 'Obrigatório'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="mb-1">{getStatusBadge(c.status, c)}</div>
                      <div className="flex gap-1.5 mt-1.5">
                        <span title={`Candidato: ${c.signedByCandidate ? 'Assinado' : 'Pendente'}`} className={`inline-flex items-center gap-0.5 text-[9px] font-extrabold px-1 rounded border ${c.signedByCandidate ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                          {c.signedByCandidate ? '✓ Aluno' : '● Aluno'}
                        </span>
                        <span title={`Nossa Empresa: ${c.signedByCompany ? 'Assinado' : 'Pendente'}`} className={`inline-flex items-center gap-0.5 text-[9px] font-extrabold px-1 rounded border ${c.signedByCompany ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          {c.signedByCompany ? '✓ Nós' : '● Nós'}
                        </span>
                        <span title={`Instituição: ${c.signedByInstitution ? 'Assinado' : 'Pendente'}`} className={`inline-flex items-center gap-0.5 text-[9px] font-extrabold px-1 rounded border ${c.signedByInstitution ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                          {c.signedByInstitution ? '✓ Escola' : '● Escola'}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                       <button 
                         onClick={() => setSelectedContract(c)}
                         className={`inline-flex items-center gap-1.5 py-1.5 px-3 border rounded text-xs font-semibold shadow-sm transition-colors cursor-pointer ${
                           !c.signedByCompany && c.status === 'Aguardando Assinaturas'
                             ? 'bg-blue-600 border-transparent text-white hover:bg-blue-700'
                             : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                         }`}
                       >
                          {!c.signedByCompany && c.status === 'Aguardando Assinaturas' ? (
                            <>
                              <FileSignature size={14} /> Assinar Termo
                            </>
                          ) : (
                            <>
                              <Info size={14} /> Detalhes
                            </>
                          )}
                       </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500 font-medium">
                    Nenhum contrato localizado para a empresa selecionada com estes filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contract Detail and Signing Panel (Modal) */}
      {selectedContract && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col p-6 overflow-y-auto animate-fade-in relative z-50">
            {/* Modal Header */}
            <header className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center border border-slate-200">
                  <FileSignature size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950">
                    Termo {selectedContract.id} - {selectedContract.type === 'TCE' ? 'Estágio' : 'Jovem Aprendiz'}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    {getStatusBadge(selectedContract.status, selectedContract)}
                    <span className="text-[11px] font-mono text-slate-400">Emissor: backoffice</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => {
                  setSelectedContract(null);
                  setSignatureError('');
                }}
                className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </header>

            {/* Modal Content */}
            <div className="flex-1 space-y-6">

              {/* Status Alert */}
              {!selectedContract.signedByCompany && selectedContract.status === 'Aguardando Assinaturas' && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-sm text-amber-800">
                  <Clock className="shrink-0 mt-0.5 text-amber-600" size={18} />
                  <div>
                    <h4 className="font-bold">Assinatura Corporativa Pendente</h4>
                    <p className="text-amber-700 text-xs mt-1">
                      Sua empresa ainda não assinou eletronicamente este termo. Preencha o painel no rodapé para simular o processo de outorga digital.
                    </p>
                  </div>
                </div>
              )}

              {selectedContract.signedByCompany && selectedContract.status === 'Aguardando Assinaturas' && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 text-sm text-blue-800">
                  <Clock className="shrink-0 mt-0.5 text-blue-600" size={18} />
                  <div>
                    <h4 className="font-bold">Aguardando Terceiros</h4>
                    <p className="text-blue-700 text-xs mt-1">
                      Nossa assinatura jurídica corporativa já foi lavrada! Aguardando coleta de assinaturas do estudante e da Instituição Conveniada para ativação jurídica final.
                    </p>
                  </div>
                </div>
              )}

              {selectedContract.status === 'Ativo' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex gap-3 text-sm text-emerald-800">
                  <CheckCircle2 className="shrink-0 mt-0.5 text-emerald-600" size={18} />
                  <div>
                    <h4 className="font-bold font-semibold">Documento Oficialmente Ativo</h4>
                    <p className="text-emerald-700 text-xs mt-1">
                      Todas as vias foram eletronicamente validadas! O aluno já está liberado para iniciar na sua empresa no INOVA.
                    </p>
                  </div>
                </div>
              )}

              {/* Tri-signature Status indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Cand Signature */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between h-28">
                  <div>
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="font-bold text-[9px] uppercase tracking-wider">Parte 1 (Estudante)</span>
                      <User size={14} />
                    </div>
                    <p className="font-bold text-slate-850 truncate">{selectedContract.candidateName}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">CPF: {selectedContract.candidateCpf}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <span className={`inline-flex items-center gap-1 font-bold text-[11px] ${selectedContract.signedByCandidate ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {selectedContract.signedByCandidate ? '✓ Assinado via Gov.br' : '● Assinatura pendente'}
                    </span>
                  </div>
                </div>

                {/* Company Signature */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between h-28">
                  <div>
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="font-bold text-[9px] uppercase tracking-wider">Parte 2 (nossa Empresa)</span>
                      <Building2 size={14} />
                    </div>
                    <p className="font-bold text-slate-850 truncate">{selectedContract.companyName}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Gestor: {activeCompany?.representative || 'Representante'}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <span className={`inline-flex items-center gap-1 font-bold text-[11px] ${selectedContract.signedByCompany ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {selectedContract.signedByCompany ? '✓ Assinado Eletronicamente' : '● Assinatura pendente'}
                    </span>
                  </div>
                </div>

                {/* Institution Signature */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between h-28">
                  <div>
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="font-bold text-[9px] uppercase tracking-wider">Parte 3 (Instituição)</span>
                      <GraduationCap size={14} />
                    </div>
                    <p className="font-bold text-slate-850 truncate">{selectedContract.institutionName}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Estudo Curricular</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <span className={`inline-flex items-center gap-1 font-bold text-[11px] ${selectedContract.signedByInstitution ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {selectedContract.signedByInstitution ? '✓ Convênio Homologado' : '● Assinatura pendente'}
                    </span>
                  </div>
                </div>
              </div>

              {/* General Terms and Cláusulas */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Características Gerais do Pacto</h4>
                
                <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Data de Início do Compacto</p>
                    <p className="font-bold text-slate-800 mt-0.5">{selectedContract.startDate}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Data de Fim Calculada</p>
                    <p className="font-bold text-slate-800 mt-0.5">{selectedContract.endDate} ({selectedContract.durationMonths} meses)</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Bolsa-Auxílio Regulamentada</p>
                    <p className="font-bold text-blue-600 mt-0.5">{selectedContract.stipend || "R$ 1.250,00 / mês"}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Auxílio Transporte</p>
                    <p className="font-bold text-slate-800 mt-0.5">{selectedContract.transportation || "R$ 150,00"}</p>
                  </div>

                  <div className="col-span-2 border-t border-slate-100 pt-3">
                    <div className="flex gap-2 items-start text-[11px]">
                      <ShieldAlert size={15} className="text-slate-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-slate-400 font-bold text-[9px] uppercase leading-tight">Seguro de Acidentes Pessoais Obrigatório</p>
                        <p className="font-medium text-slate-700 mt-0.5">
                          Administrado pela cooperativa {selectedContract.insuranceCompany || 'Sura Seguros'} com Apólice nº {selectedContract.insurancePolicy} cobrindo o aluno em suas dependências operativas.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Term Legal content simulator */}
              <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 h-36 overflow-y-auto text-[10px] text-slate-500 font-mono leading-relaxed select-none">
                <p className="text-center font-bold text-slate-800 mb-2 uppercase text-[10px]">ANEXOS LEGAIS DO TERMO DE ESTÁGIO</p>
                <p className="mb-2">Ao abrigo da Lei nº 11.788, de 25/09/2008, e de acordo com o plano conjunto acordado com o Instituto INOVA:</p>
                <p className="mb-2"><b>CLÁUSULA QUARTA - Do Desligamento:</b> O encerramento do estágio dar-se-á ao término de sua vigência ordinária ou, antecipadamente, por iniciativa do estagiário ou rescisão direta de conveniência motivada ou imotivada da CONCEDENTE.</p>
                <p className="mb-1"><b>CLÁUSULA QUINTA - Do Recesso Remunerado:</b> Sempre que o estágio tiver duração igual ou superior a 1 (um) ano, o estagiário gozará de período de recesso de 30 (trinta) dias, a ser fruído preferencialmente durante suas férias escolares, nos termos regulados em lei.</p>
              </div>

              {/* Simulated Signature Input Portal */}
              {!selectedContract.signedByCompany && selectedContract.status === 'Aguardando Assinaturas' && (
                <form 
                  onSubmit={handleSimulateCompanySignature} 
                  className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 space-y-3 shrink-0"
                >
                  <p className="text-xs font-bold text-blue-900 flex items-center gap-1">
                    <FileSignature size={15} /> Confirmar Assinatura pelo Representante Legal
                  </p>
                  
                  {signatureSuccess ? (
                    <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 rounded px-3 py-2 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 size={15} /> Assinatura corporativa lavrada e registrada na base de dados!
                    </div>
                  ) : (
                    <>
                      {signatureError && (
                        <p className="text-[11px] text-red-700 font-bold bg-white border border-red-200 p-2 rounded">{signatureError}</p>
                      )}
                      <div className="flex gap-3 items-end">
                        <div className="flex-1">
                          <label className="block text-[9px] uppercase font-bold text-slate-500 mb-1">Nome do Signatário / Cargo Autorizado</label>
                          <input 
                            type="text" 
                            value={representativeName}
                            onChange={(e) => setRepresentativeName(e.target.value)}
                            placeholder="Ex: Roberto Antunes - Diretor de RH"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 text-xs font-bold"
                          />
                        </div>
                        <button 
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition shadow-sm cursor-pointer"
                        >
                          Coletar Assinatura Digital
                        </button>
                      </div>
                    </>
                  )}
                </form>
              )}

            </div>

            {/* Modal Footer */}
            <footer className="border-t border-slate-100 pt-4 mt-6 flex justify-end shrink-0">
              <button 
                onClick={() => setSelectedContract(null)}
                className="px-4 py-2 border border-slate-200 bg-white rounded-md text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Retornar ao Painel
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
