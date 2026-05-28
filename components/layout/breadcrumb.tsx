'use client';

import { ChevronRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import React from 'react';

const routeNames: Record<string, string> = {
  'candidato': 'Área do Candidato',
  'curriculo': 'Meu Currículo',
  'vagas': 'Vagas',
  'empresa': 'Portal da Empresa',
  'candidatos': 'Candidatos',
  'contratos': 'Contratos',
  'instituicao': 'Gestão Escolar',
  'alunos': 'Alunos Inscritos',
  'convenios': 'Convênios',
  'backoffice': 'Módulo Backoffice',
  'curriculos': 'Banco de Currículos',
  'empresas': 'Empresas Parceiras',
  'instituicoes': 'Instituições de Ensino',
  'configuracoes': 'Configurações',
};

export default function Breadcrumb() {
  const pathname = usePathname();
  if (!pathname || pathname === '/') return null;

  const paths = pathname.split('/').filter((p) => p !== '');
  
  if (paths.length === 0) return null;

  return (
    <div className="flex items-center gap-2 text-slate-500 text-sm">
      {paths.map((path, index) => {
        const isLast = index === paths.length - 1;
        const name = routeNames[path] || path;

        return (
          <React.Fragment key={path}>
            <span className={isLast ? "font-semibold text-slate-900 capitalize" : "capitalize"}>
              {name}
            </span>
            {!isLast && <ChevronRight className="w-4 h-4" />}
          </React.Fragment>
        );
      })}
    </div>
  );
}
