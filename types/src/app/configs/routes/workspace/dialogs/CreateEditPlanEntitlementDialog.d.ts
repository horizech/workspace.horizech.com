import { WorkspacePlan, WorkspacePlanEntitlement } from "../interfaces/workspaceInterfaces";
interface CreateEditPlanEntitlementDialogProps {
    open: boolean;
    onClose: () => void;
    plan: WorkspacePlan | null;
    planEntitlement: WorkspacePlanEntitlement | null;
}
export default function CreateEditPlanEntitlementDialog({ open, onClose, plan, planEntitlement, }: CreateEditPlanEntitlementDialogProps): import("react/jsx-runtime").JSX.Element;
export {};
