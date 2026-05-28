'use client';

import { Download, FileSpreadsheet, FileArchive, Search, Calendar, FileText, CheckCircle2, ChevronRight, RefreshCw, X } from "lucide-react";
import React, { useEffect, useState } from 'react';
import { getExports, ExportReport, generateExportReport, getCandidates, getVacancies } from '@/lib/db';

export default function ExportacoesPage() {
  const [reports, setReports] = useState<ExportReport[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formatFilter, setFormatFilter] = useState('Todos');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loadReportsList = () => {
      setReports(getExports());
    };
    loadReportsList();
    window.addEventListener('inova_db_updated', loadReportsList);
    return () => {
       window.removeEventListener('inova_db_updated', loadReportsList);
    };
  }, []);

  const handleGenerateCustom = () => {
     // Generate an instantaneous full system report
     const totalCurriculos = getCandidates().length;
     const totalVagas = getVacancies().length;
     const suffixCounter = reports.length + 1;
     
     generateExportReport(
       `Relatorio_Auditoria_Performance_${suffixCounter}`,
       "Desempenho Geral e Indicadores",
       "XLSX",
       `Currículos: ${totalCurriculos}, Vagas: ${totalVagas}`,
       totalCurriculos + totalVagas
     );

     showToast("Indicador executivo XLSX gerado com sucesso!");
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleDownload = (reportName: string, format: string) => {
     showToast(`Fazendo download simulado de ${reportName}.${format.toLowerCase()}...`);
  };

  // Filtration
  const filtered = reports.filter(r => {
    const matchesSearch = !searchTerm || 
                          r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          r.type.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesFormat = formatFilter === 'Todos' || r.format === formatFilter;

    return matchesSearch && matchesFormat;
  });

  return (
    <div className="flex flex-col h-full w-full relative">
       
       {toast && (
         <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-850 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-400" />
            {toast}
         </div>
       )}

       <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Relatórios e Exportações</h2>
          <p className="text-slate-500 text-sm mt-1">Visualize e baixe instantaneamente relatórios de auditoria gerados por filtros de triagem.</p>
        </div>
        <div className="flex items-center gap-2">
           <button 
             onClick={handleGenerateCustom}
             className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
           >
              <FileSpreadsheet size={16} /> Solicitar Novo Relatório Geral
           </button>
        </div>
      </header>

      {/* Dynamic Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm shrink-0 mb-4 flex gap-4 items-center flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Extrato</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Nome do relatório ou módulo..." 
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" 
            />
          </div>
        </div>
        
        <div className="w-48">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Formato</label>
          <select 
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="Todos">Todos</option>
            <option value="CSV">CSV</option>
            <option value="XLSX">XLSX</option>
          </select>
        </div>
      </div>

      {/* Reports Listing */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Nome de Arquivo</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Módulo / Origem</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Parâmetros / Filtros Aplicados</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Data Histórica</th>
                <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.length > 0 ? (
                filtered.map((rep) => (
                  <tr key={rep.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-5 py-4 align-middle">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded border flex items-center justify-center shrink-0 ${
                          rep.format === 'CSV' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                        }`}>
                          {rep.format === 'CSV' ? <FileSpreadsheet size={16} /> : <FileText size={16} />}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{rep.name}.{rep.format.toLowerCase()}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{rep.recordsCount} registros processados</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 align-middle whitespace-nowrap font-semibold text-slate-700">
                      {rep.type}
                    </td>
                    <td className="px-5 py-4 align-middle text-slate-500 max-w-xs truncate" title={rep.filters}>
                      {rep.filters}
                    </td>
                    <td className="px-5 py-4 align-middle text-center whitespace-nowrap text-slate-500 font-medium">
                      <div className="flex items-center justify-center gap-1"><Calendar size={14} className="text-slate-400" /> {rep.date}</div>
                    </td>
                    <td className="px-5 py-4 align-middle text-right">
                       <button 
                         onClick={() => handleDownload(rep.name, rep.format)}
                         className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 text-slate-705 text-xs font-bold rounded-lg hover:bg-slate-50 hover:border-blue-400 cursor-pointer shadow-xs"
                       >
                          <Download size={13} /> Descarregar
                       </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={5} className="text-center py-12 text-slate-500 italic">Nenhum relatório exportado com os critérios selecionados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
