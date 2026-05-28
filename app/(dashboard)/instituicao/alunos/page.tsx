'use client';

import { 
  Users, 
  Search, 
  Download, 
  Settings2, 
  BellElectric, 
  FileText, 
  X, 
  Clock, 
  CheckCircle2, 
  Calendar, 
  Info,
  GraduationCap
} from "lucide-react";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { 
  getCandidates, 
  getContracts, 
  getInstitutions, 
  Candidate, 
  Contract, 
  Institution 
} from "@/lib/db";

export default function InstituicaoAlunosPage() {
  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    return typeof window !== 'undefined' ? getCandidates() : [];
  });
  const [contracts, setContracts] = useState<Contract[]>(() => {
    return typeof window !== 'undefined' ? getContracts() : [];
  });
  const [institutions, setInstitutions] = useState<Institution[]>(() => {
    return typeof window !== 'undefined' ? getInstitutions() : [];
  });
  
  // Simulated school focus
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>('inst-1');
  
  // Searching & filtering state
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('Todos os Cursos');
  const [statusFilter, setStatusFilter] = useState('Qualquer');

  // Selected student contract details modal state
  const [activeContract, setActiveContract] = useState<Contract | null>(null);

  useEffect(() => {
    const loadData = () => {
      setCandidates(getCandidates());
      setContracts(getContracts());
      setInstitutions(getInstitutions());
    };

    window.addEventListener('inova_db_updated', loadData);
    return () => {
      window.removeEventListener('inova_db_updated', loadData);
    };
  }, []);

  const activeSchool = institutions.find(inst => inst.id === selectedInstitutionId) || institutions[0];

  // Candidates that are affiliated with the selected school
  const schoolCandidates = candidates.filter(cand => 
    cand.education?.some(edu => edu.institutionId === selectedInstitutionId) ||
    cand.currentInstitution?.toLowerCase().includes(activeSchool?.name.toLowerCase())
  );

  // Filter students
  const filteredStudents = schoolCandidates.filter(student => {
    const studentContracts = contracts.filter(c => c.candidateCpf === student.cpf);
    const hasContract = studentContracts.length > 0;
    const hasPending = studentContracts.some(c => c.status === 'Aguardando Assinaturas');
    
    // Search filter
    const matchesSearch = 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.cpf.includes(searchTerm) ||
      (student.id && student.id.toLowerCase().includes(searchTerm.toLowerCase()));

    // Course filter
    let matchesCourse = true;
    if (courseFilter !== 'Todos os Cursos') {
      const matchesEdu = !!student.education?.some(e => e.level.toLowerCase().includes(courseFilter.toLowerCase()));
      const matchesProfile = !!(student.professionalProfile && student.professionalProfile.toLowerCase().includes(courseFilter.toLowerCase()));
      matchesCourse = matchesEdu || matchesProfile;
    }

    // Status filter
    let matchesStatus = true;
    if (statusFilter === 'Empregados (Estágio/Aprendiz)') {
      matchesStatus = student.status === 'Contratado' || hasContract;
    } else if (statusFilter === 'Buscando Oportunidade') {
      matchesStatus = student.status !== 'Contratado' && !hasContract;
    } else if (statusFilter === 'Contrato Pendente Assinatura') {
      matchesStatus = hasPending;
    }

    return matchesSearch && matchesCourse && matchesStatus;
  });

  const getStudentStatusBadge = (student: Candidate) => {
    const studentContract = contracts.find(c => c.candidateCpf === student.cpf);
    
    if (studentContract) {
      if (studentContract.status === 'Ativo') {
        return (
          <div>
            <div className="font-bold text-emerald-700 flex items-center gap-1.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> 
              Estagiário Ativo
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              {studentContract.companyName} - Vigência até {studentContract.endDate}
            </div>
          </div>
        );
      }
      if (studentContract.status === 'Aguardando Assinaturas') {
        const isPendingWeSign = !studentContract.signedByInstitution;
        return (
          <div>
            <div className="font-bold text-amber-700 flex items-center gap-1.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span> 
              {isPendingWeSign ? 'Pendente Nossa Assinatura' : 'Assinado / Pendente Outros'}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              Doc {studentContract.type}: {studentContract.id}
            </div>
          </div>
        );
      }
    }

    if (student.status === 'Contratado') {
      return (
        <div>
          <div className="font-bold text-zinc-700 flex items-center gap-1.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-zinc-500"></span> 
            Contratado
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">Sem via indexada</div>
        </div>
      );
    }

    // Active recruitment processes
    return (
      <div>
        <div className="font-bold text-blue-700 flex items-center gap-1.5 text-xs">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span> 
          Buscando Oportunidades
        </div>
        <div className="text-[10px] text-emerald-600 font-extrabold mt-0.5 uppercase tracking-wider">
          Currículo Ativo INOVA
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-sans">Alunos Vinculados e Admissões</h2>
          <p className="text-slate-500 text-sm mt-1">
            Lista de alunos matriculados e acompanhamento unificado dos seus contratos de estágio regulados no INOVA.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Simulated School Switcher */}
          <div className="bg-white border border-slate-200 rounded-lg p-2.5 shadow-xs flex items-center gap-2">
            <GraduationCap size={15} className="text-blue-600" />
            <select 
              value={selectedInstitutionId}
              onChange={(e) => {
                setSelectedInstitutionId(e.target.value);
                setActiveContract(null);
              }}
              className="text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded px-2 py-0.5 focus:outline-none"
            >
              {institutions.map(inst => (
                <option key={inst.id} value={inst.id}>
                  {inst.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm shrink-0 mb-4 flex gap-4 items-center flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Aluno</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Digite o nome, CPF ou registro..." 
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors" 
            />
          </div>
        </div>
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Filtro de Conteúdo Curricular</label>
          <select 
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
          >
            <option>Todos os Cursos</option>
            <option>Médio</option>
            <option>Logística</option>
            <option>Administração</option>
            <option>Tecnologia</option>
          </select>
        </div>
        <div className="w-56">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status de Ocupação</label>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
          >
            <option>Qualquer</option>
            <option>Empregados (Estágio/Aprendiz)</option>
            <option>Buscando Oportunidade</option>
            <option>Contrato Pendente Assinatura</option>
          </select>
        </div>
      </div>

      {/* Student List Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[900px]">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
              <tr className="font-semibold text-slate-600 text-xs">
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Aluno / Identificação</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Curso / Nível Pedagógico</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status Ocupacional</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Seguro Obrigatório</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Contrato TCE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => {
                  const studentContract = contracts.find(c => c.candidateCpf === student.cpf);
                  return (
                    <tr key={student.id || student.cpf} className="hover:bg-slate-50/70 transition-colors group">
                      <td className="px-5 py-3.5 align-top">
                        <div className="font-bold text-slate-900 text-xs">{student.name}</div>
                        <div className="text-[10px] text-slate-500 mt-1">CPF: {student.cpf} • Idade: {student.age} anos</div>
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        <div className="font-medium text-slate-800 text-xs">
                          {student.education?.[0]?.level || "Ensino Médio Pleno"}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {student.education?.[0]?.status || "Em Andamento"}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        {getStudentStatusBadge(student)}
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        {studentContract ? (
                          <div className="text-xs">
                            <div className="font-semibold text-slate-700">{studentContract.insuranceCompany || 'Previsul'}</div>
                            <div className="text-[10px] text-slate-400">{studentContract.insurancePolicy || 'AP-Obrigatória'}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-xs">-</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 align-top text-right">
                        {studentContract ? (
                          <button 
                            onClick={() => setActiveContract(studentContract)}
                            className="inline-flex items-center gap-1 text-[11px] font-extrabold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded px-2.5 py-1.5 transition cursor-pointer"
                          >
                            <FileText size={12} /> Ver Contrato
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400 font-semibold italic bg-slate-50 border border-slate-100 px-2 py-1.5 rounded">Sem Vínculo</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-400 text-xs font-semibold">
                    Nenhum estudante localizado para esta escola com os filtros ativos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="shrink-0 border-t border-slate-200 bg-slate-50 px-5 py-3.5 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Mostrando {filteredStudents.length} alunos cadastrados</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50 shadow-xs text-slate-700 font-semibold disabled:opacity-50" disabled>Anterior</button>
            <button className="px-3 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50 shadow-xs text-slate-700 font-semibold disabled:opacity-50" disabled>Próximo</button>
          </div>
        </div>
      </div>

      {/* Inline Contract View Modal for Student Profile */}
      {activeContract && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl flex flex-col max-h-[90vh]">
            <header className="p-4 border-b border-slate-105 flex items-center justify-between bg-slate-50/50 rounded-t-xl">
              <div className="flex items-center gap-2">
                <FileText className="text-blue-600" size={18} />
                <h3 className="font-bold text-slate-900 text-sm">
                  Visualizador de Documentos - Estagiário {activeContract.candidateName}
                </h3>
              </div>
              <button 
                onClick={() => setActiveContract(null)}
                className="w-7 h-7 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X size={14} />
              </button>
            </header>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs leading-relaxed text-blue-800 flex gap-2">
                <Info size={16} className="shrink-0 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-bold">Termo de Compromisso Oficial ({activeContract.type})</h4>
                  <p className="mt-0.5 text-blue-700">Código do Documento: <span className="font-mono font-bold text-blue-900">{activeContract.id}</span></p>
                </div>
              </div>

              {/* Status Row */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Estudante (CPF)</span>
                  <span className="font-bold text-slate-800 block truncate">{activeContract.candidateName}</span>
                  <span className="text-[10px] text-slate-500 font-mono">CPF: {activeContract.candidateCpf}</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Empresa Concedente</span>
                  <span className="font-bold text-slate-800 block truncate">{activeContract.companyName}</span>
                  <span className="text-[10px] text-slate-500">ID Concedente: {activeContract.companyId}</span>
                </div>
              </div>

              {/* Legal data */}
              <div className="p-4.5 border border-slate-200 rounded-lg space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400 font-bold">Vigência:</span>
                  <span className="font-bold text-slate-800">{activeContract.startDate} a {activeContract.endDate} ({activeContract.durationMonths} meses)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400 font-bold">Bolsa-Auxílio:</span>
                  <span className="font-bold text-blue-600">{activeContract.stipend || "R$ 1.250,00"}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400 font-bold">Auxílio Transporte:</span>
                  <span className="font-bold text-slate-800">{activeContract.transportation || "R$ 150,00"}</span>
                </div>
                <div className="flex justify-between pb-0.5">
                  <span className="text-slate-400 font-bold">Seguro:</span>
                  <span className="font-semibold text-slate-700">{activeContract.insuranceCompany} (Apólice {activeContract.insurancePolicy})</span>
                </div>
              </div>

              {/* Signature list */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Auditoria das Assinaturas Digitais</span>
                <div className="grid grid-cols-3 gap-2 text-[10px]">
                  <div className={`p-2 rounded border text-center ${activeContract.signedByCandidate ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                    {activeContract.signedByCandidate ? '✓ Aluno Assinou' : '● Pendente Aluno'}
                  </div>
                  <div className={`p-2 rounded border text-center ${activeContract.signedByCompany ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                    {activeContract.signedByCompany ? '✓ Empresa Assinou' : '● Pendente Empresa'}
                  </div>
                  <div className={`p-2 rounded border text-center ${activeContract.signedByInstitution ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                    {activeContract.signedByInstitution ? '✓ Escola Assinou' : '● Pendente Escola'}
                  </div>
                </div>
              </div>
            </div>

            <footer className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-end gap-2">
              <button 
                onClick={() => setActiveContract(null)}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-md text-xs font-semibold hover:bg-slate-100 cursor-pointer"
              >
                Voltar
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
