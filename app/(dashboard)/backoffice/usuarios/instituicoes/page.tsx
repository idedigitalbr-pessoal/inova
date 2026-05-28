import { UsuariosListView } from "@/components/usuarios/usuarios-list-view";

export default function InstituicoesUsuariosPage() {
   return <UsuariosListView initialRoleFilter="Instituição" hideRoleSelector={true} title="Gestão de Instituições" />;
}
