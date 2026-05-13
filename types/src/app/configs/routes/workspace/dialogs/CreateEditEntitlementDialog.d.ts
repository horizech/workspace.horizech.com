import { WorkspaceEntitlement } from "../interfaces/workspaceInterfaces";
interface CreateEditEntitlementDialogProps {
    open: boolean;
    onClose: () => void;
    initialData?: WorkspaceEntitlement | null;
}
declare function CreateEditEntitlementDialog({ open, onClose, initialData, }: CreateEditEntitlementDialogProps): import("react/jsx-runtime").JSX.Element;
export default CreateEditEntitlementDialog;
