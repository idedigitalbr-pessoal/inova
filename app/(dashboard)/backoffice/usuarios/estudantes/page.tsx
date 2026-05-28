import { UsuariosListView } from "@/components/usuarios/usuarios-list-view";

export default function EstudantesPage() {
   return <UsuariosListView initialRoleFilter="Candidato" hideRoleSelector={true} title="Gestão de Estudantes" />;
}
