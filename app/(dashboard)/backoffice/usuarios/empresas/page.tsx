import { UsuariosListView } from "@/components/usuarios/usuarios-list-view";

export default function EmpresasPage() {
   return <UsuariosListView initialRoleFilter="Empresa" hideRoleSelector={true} title="Gestão de Empresas" />;
}
