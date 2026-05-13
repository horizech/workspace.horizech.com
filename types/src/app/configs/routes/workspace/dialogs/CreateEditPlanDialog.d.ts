import { WorkspacePlan } from "../interfaces/workspaceInterfaces";
interface CreateEditPlanDialogProps {
    open: boolean;
    onClose: () => void;
    initialData?: WorkspacePlan | null;
}
declare function CreateEditPlanDialog({ open, onClose, initialData, }: CreateEditPlanDialogProps): import("react/jsx-runtime").JSX.Element;
export default CreateEditPlanDialog;
