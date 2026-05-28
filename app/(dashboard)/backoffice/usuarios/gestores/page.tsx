import { UsuariosListView } from "@/components/usuarios/usuarios-list-view";

export default function GestoresPage() {
   return <UsuariosListView initialRoleFilter="Gestor (Backoffice)" hideRoleSelector={true} title="Gestão de Gestores" />;
}
