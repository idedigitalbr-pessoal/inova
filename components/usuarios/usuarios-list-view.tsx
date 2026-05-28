"use client";

import { Search, Plus, Filter, Key, Shield, UserX, UserCheck, Edit2 } from "lucide-react";
import React, { useState } from "react";
import Link from "next/link";
import { getCandidates } from "@/lib/db";

// Mock user accounts based on existing candidates plus some admins/companies
export const getMockUsers = () => {
   const candidates = getCandidates();
   const baseUsers = candidates.map((c, index) => {
      const hasCurriculo = index !== 1; // Fake one without curriculum
      
      // Simulate some dates
      const baseDate = new Date();
      let updatedAt = '';
      if (index === 0) {
         // updated 10 days ago (green)
         baseDate.setDate(baseDate.getDate() - 10);
      } else if (index === 2) {
         // updated 3 months ago (yellow)
         baseDate.setMonth(baseDate.getMonth() - 3);
      } else if (hasCurriculo) {
         // updated 1 year ago (red)
         baseDate.setFullYear(baseDate.getFullYear() - 1);
      }
      
      if (hasCurriculo) {
         updatedAt = baseDate.toLocaleDateString('pt-BR');
      }

      return {
         id: `usr-cand-${c.id}`,
         name: c.name,
         email: c.email,
         role: 'Candidato',
         status: 'Ativo',
         lastLogin: 'Há 2 dias',
         linkedId: hasCurriculo ? c.id : null,
         hasCurriculum: hasCurriculo,
         curriculumStatus: hasCurriculo ? (c.status || 'Disponível') : null,
         curriculumCreatedAt: hasCurriculo ? '10/05/2023' : null,
         curriculumUpdatedAt: hasCurriculo ? updatedAt : null,
         rawUpdatedAt: hasCurriculo ? baseDate : null,
      }
   });

   // Add couple more candidates manually to show more list
   baseUsers.push({
      id: 'usr-cand-new1',
      name: 'Gabriel Martins',
      email: 'gabriel.martins@email.com',
      role: 'Candidato',
      status: 'Ativo',
      lastLogin: 'Hoje',
      linkedId: 'cand-new1',
      hasCurriculum: true,
      curriculumStatus: 'Contratado',
      curriculumCreatedAt: '05/01/2022',
      curriculumUpdatedAt: '12/01/2023', // Red (old)
      rawUpdatedAt: new Date(2023, 0, 12),
   });

   const users = [...baseUsers];
   
   users.push({
      id: 'usr-adm-1',
      name: 'João Silva',
      email: 'joao.admin@inova.com.br',
      role: 'Gestor (Backoffice)',
      status: 'Ativo',
      lastLogin: 'Hoje',
      linkedId: null,
      hasCurriculum: false,
      curriculumStatus: null,
      curriculumCreatedAt: null,
      curriculumUpdatedAt: null,
      rawUpdatedAt: null,
   });

   users.push({
      id: 'usr-emp-1',
      name: 'Tech Solutions Rep',
      email: 'financeiro@techsolutions.com',
      role: 'Empresa',
      status: 'Ativo',
      lastLogin: 'Ontem',
      linkedId: 'emp-1',
      hasCurriculum: false,
      curriculumStatus: null,
      curriculumCreatedAt: null,
      curriculumUpdatedAt: null,
      rawUpdatedAt: null,
   });

   users.push({
      id: 'usr-inst-1',
      name: 'Diretoria UNISP',
      email: 'diretoria@unisp.edu.br',
      role: 'Instituição',
      status: 'Pendente',
      lastLogin: 'Nunca',
      linkedId: 'inst-1',
      hasCurriculum: false,
      curriculumStatus: null,
      curriculumCreatedAt: null,
      curriculumUpdatedAt: null,
      rawUpdatedAt: null,
   });

   return users.sort((a, b) => b.role.localeCompare(a.role));
};

export function UsuariosListView({ initialRoleFilter = 'Todos', hideRoleSelector = false, title = "Gestão de Usuários" }: { initialRoleFilter?: string, hideRoleSelector?: boolean, title?: string }) {
  const [users, setUsers] = useState(getMockUsers());
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState(initialRoleFilter);
  const [toast, setToast] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');

  const filteredUsers = users.filter(usr => {
     if (filterRole !== 'Todos' && usr.role !== filterRole) return false;
     if (searchTerm && !usr.name.toLowerCase().includes(searchTerm.toLowerCase()) && !usr.email.toLowerCase().includes(searchTerm.toLowerCase())) return false;
     return true;
  });

  const handleCreateUser = () => {
     if (!newUserName || !newUserEmail) {
        setToast("Preencha nome e e-mail.");
        setTimeout(() => setToast(null), 3000);
        return;
     }

     const newUser = {
        id: `usr-new-${Date.now()}`,
        name: newUserName,
        email: newUserEmail,
        role: initialRoleFilter !== 'Todos' ? initialRoleFilter : 'Candidato',
        status: 'Pendente',
        lastLogin: 'Nunca',
        linkedId: null,
        hasCurriculum: false,
        curriculumStatus: null,
        curriculumCreatedAt: null,
        curriculumUpdatedAt: null,
        rawUpdatedAt: null,
     };

     setUsers([newUser, ...users]);
     setNewUserName('');
     setNewUserEmail('');
     setIsModalOpen(false);
     setToast(`${initialRoleFilter === 'Candidato' ? 'Novo estudante' : 'Novo usuário'} cadastrado com sucesso!`);
     setTimeout(() => setToast(null), 3000);
  };

  const handleResetPassword = (email: string) => {
     setToast(`Link de redefinição de senha enviado para ${email}`);
     setTimeout(() => setToast(null), 3000);
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
     const newStatus = currentStatus === 'Ativo' ? 'Bloqueado' : 'Ativo';
     setUsers(users.map(u => u.id === id ? { ...u, status: newStatus } : u));
     setToast(`Status do usuário alterado para ${newStatus}`);
     setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="flex flex-col w-full relative pb-10">
      {toast && (
        <div className="absolute top-0 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-5">
          <Key size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Header Container */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
         <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-60 pointer-events-none"></div>
         
         <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">{title}</h1>
            <p className="text-slate-500 text-sm">Controle de acesso, permissões e contas de sistema.</p>
         </div>
         
         <div className="flex items-center gap-3 shrink-0">
            <button 
               onClick={() => setIsModalOpen(true)}
               className="px-5 py-2.5 bg-slate-900 text-white font-bold text-sm rounded-lg hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2"
            >
               <Plus size={16} /> {initialRoleFilter === 'Candidato' ? 'Novo Estudante' : 'Novo Usuário'}
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total de Contas</p>
            <p className="text-3xl font-black text-slate-800">{filteredUsers.length}</p>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Ativos</p>
            <p className="text-3xl font-black text-emerald-600">{filteredUsers.filter(u => u.status === 'Ativo').length}</p>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Pendentes</p>
            <p className="text-3xl font-black text-amber-600">{filteredUsers.filter(u => u.status === 'Pendente').length}</p>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Bloqueados</p>
            <p className="text-3xl font-black text-red-600">{filteredUsers.filter(u => u.status === 'Bloqueado').length}</p>
         </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm mb-6 flex flex-col relative z-20">
         <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center bg-slate-50/50">
            <div className="relative flex-1">
               <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
               <input 
                  type="text" 
                  placeholder="Buscar usuário por nome ou email..." 
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
            {!hideRoleSelector && (
               <div className="flex items-center gap-3 min-w-[200px]">
                  <Filter size={18} className="text-slate-400" />
                  <select 
                     className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                     value={filterRole}
                     onChange={(e) => setFilterRole(e.target.value)}
                  >
                     <option value="Todos">Todos os Papéis</option>
                     <option value="Candidato">Candidato</option>
                     <option value="Empresa">Empresa</option>
                     <option value="Instituição">Instituição</option>
                     <option value="Gestor (Backoffice)">Gestor (Backoffice)</option>
                  </select>
               </div>
            )}
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-500 bg-slate-50/50">
                     <th className="font-bold py-4 px-6 md:w-[30%]">Usuário</th>
                     {initialRoleFilter === 'Candidato' ? (
                        <>
                           <th className="font-bold py-4 px-6">Currículo</th>
                           <th className="font-bold py-4 px-6">Modificação</th>
                        </>
                     ) : (
                        <th className="font-bold py-4 px-6">Papel / Acesso</th>
                     )}
                     <th className="font-bold py-4 px-6">Status Conta</th>
                     <th className="font-bold py-4 px-6 text-right">Ações</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {filteredUsers.length === 0 ? (
                     <tr>
                        <td colSpan={initialRoleFilter === 'Candidato' ? 5 : 4} className="py-8 text-center text-slate-500 text-sm font-medium">
                           Nenhum usuário encontrado para a busca.
                        </td>
                     </tr>
                  ) : (
                     filteredUsers.map((usr) => (
                        <tr key={usr.id} className="hover:bg-slate-50 transition-colors group">
                           <td className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 font-bold flex items-center justify-center shrink-0">
                                    {usr.name.substring(0, 2).toUpperCase()}
                                 </div>
                                 <div className="min-w-0">
                                    <p className="font-bold text-slate-800 text-sm truncate pr-4">{usr.name}</p>
                                    <p className="text-xs text-slate-500 truncate mt-0.5 pr-4 flex items-center gap-1">
                                       {usr.email}
                                    </p>
                                 </div>
                              </div>
                           </td>
                           
                           {initialRoleFilter === 'Candidato' ? (
                              <>
                                 <td className="py-4 px-6">
                                    {usr.hasCurriculum ? (
                                       <div className="flex flex-col gap-1 items-start">
                                          <Link href={`/backoffice/curriculos/${usr.linkedId}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 w-max rounded bg-blue-100 hover:bg-blue-200 text-blue-800 transition-colors text-[11px] font-bold uppercase tracking-wider border border-blue-200 cursor-pointer">
                                             Possui Currículo
                                          </Link>
                                          <span className="text-xs font-bold text-slate-600 truncate mt-1">Status: {usr.curriculumStatus}</span>
                                       </div>
                                    ) : (
                                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-slate-500 text-[11px] font-bold uppercase tracking-wider border border-slate-200">
                                          Sem Currículo
                                       </span>
                                    )}
                                 </td>
                                 <td className="py-4 px-6">
                                    {usr.hasCurriculum && usr.rawUpdatedAt ? (() => {
                                       const daysDiff = Math.floor((new Date().getTime() - usr.rawUpdatedAt.getTime()) / (1000 * 3600 * 24));
                                       let badgeColor = "bg-emerald-100 text-emerald-800 border-emerald-200";
                                       let badgeText = "Atualizado";
                                       if (daysDiff > 180) {
                                          badgeColor = "bg-red-100 text-red-800 border-red-200";
                                          badgeText = "Desatualizado";
                                       } else if (daysDiff > 60) {
                                          badgeColor = "bg-amber-100 text-amber-800 border-amber-200";
                                          badgeText = "Atenção";
                                       }

                                       return (
                                          <div className="flex flex-col items-start gap-1">
                                             <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${badgeColor}`}>
                                                {badgeText}
                                             </span>
                                             <p className="text-xs text-slate-800 mt-1"><span className="text-slate-500">Cad.:</span> {usr.curriculumCreatedAt}</p>
                                             <p className="text-xs text-slate-800"><span className="text-slate-500">Atuali.:</span> {usr.curriculumUpdatedAt}</p>
                                          </div>
                                       );
                                    })() : (
                                       <span className="text-xs text-slate-400">-</span>
                                    )}
                                 </td>
                              </>
                           ) : (
                              <td className="py-4 px-6">
                                 <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider border border-slate-200">
                                    {usr.role.includes('Gestor') ? <Shield size={12} className="text-purple-600" /> : null}
                                    {usr.role}
                                 </div>
                              </td>
                           )}

                           <td className="py-4 px-6">
                              {usr.status === 'Ativo' ? (
                                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider border border-emerald-200">
                                    Ativo
                                 </span>
                              ) : usr.status === 'Bloqueado' ? (
                                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-100 text-red-800 text-[11px] font-bold uppercase tracking-wider border border-red-200">
                                    Bloqueado
                                 </span>
                              ) : (
                                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider border border-amber-200">
                                    {usr.status}
                                 </span>
                              )}
                              <p className="text-[10px] text-slate-400 mt-1">L: {usr.lastLogin}</p>
                           </td>
                           <td className="py-4 px-6 text-right">
                              <div className="flex items-center justify-end gap-2 transition-opacity">
                                 <button
                                    onClick={() => handleResetPassword(usr.email)}
                                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                    title="Gerar Nova Senha e Enviar por Email"
                                 >
                                    <Key size={16} />
                                 </button>
                                 
                                 {usr.role === 'Candidato' && usr.hasCurriculum && usr.linkedId && (
                                    <Link 
                                       href={`/backoffice/curriculos/${usr.linkedId}`}
                                       className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                                       title="Ver Currículo do Aluno"
                                    >
                                       <Edit2 size={16} />
                                    </Link>
                                 )}

                                 <button
                                    onClick={() => handleToggleStatus(usr.id, usr.status)}
                                    className={`p-1.5 rounded-md transition-colors ${usr.status === 'Ativo' ? 'text-slate-400 hover:text-red-600 hover:bg-red-50' : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'}`}
                                    title={usr.status === 'Ativo' ? "Bloquear Conta" : "Ativar Conta"}
                                 >
                                    {usr.status === 'Ativo' ? <UserX size={16} /> : <UserCheck size={16} />}
                                 </button>
                              </div>
                           </td>
                        </tr>
                     ))
                  )}
               </tbody>
            </table>
         </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">
                {initialRoleFilter === 'Candidato' ? 'Cadastrar Novo Estudante' : 'Cadastrar Novo Usuário'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">Insira os dados básicos para criar a conta.</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  value={newUserName}
                  onChange={e => setNewUserName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="Ex: João da Silva"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">E-mail</label>
                <input 
                  type="email" 
                  value={newUserEmail}
                  onChange={e => setNewUserEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="Ex: joao@email.com"
                />
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-200 hover:text-slate-800 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleCreateUser}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors"
              >
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
