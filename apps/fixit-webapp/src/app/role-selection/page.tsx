import PDiv from "@/components/wrapper/PermissionWrapper";
import { Roles } from "@/lib/permissions";


export default function RoleSelection() {
  return (
    <PDiv allowFor={Roles.Admin} render={() => (
      <div>I am allowed</div>
      )} 
      renderIfNotAllowed={() => (
        <div>I am not allowed</div>
      )}
    />
  );
}
