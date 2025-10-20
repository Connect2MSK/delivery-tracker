import { ReactNode } from "react";
import { useAppSelector } from "../../app/store";

type Props = { roles: string[]; children: ReactNode };

export const RoleGuard = ({ roles, children }: Props) => {
  const user = useAppSelector((s) => s.auth.user);
  if (!user) return <div className="p-6">Please log in</div>;
  return roles.includes(user.role) ? (
    <>{children}</>
  ) : (
    <div className="p-6">Not authorized</div>
  );
};
