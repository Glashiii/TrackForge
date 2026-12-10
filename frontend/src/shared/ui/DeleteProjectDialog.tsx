import Modal from "./Modal.tsx";
import ConfirmDeleteProjectForm from "../../pages/projects/ConfirmDeleteProjectForm.tsx";
import type {ProjectResponse} from "../api/types/project.ts";

type DeleteProjectDialogProps = {
    project: ProjectResponse;
    onConfirm: () => void;
    onClose: () => void;
    isPending: boolean;
    error: Error | null;
}

export default function DeleteProjectDialog( props: DeleteProjectDialogProps ) {

    return (
        <Modal
            open={props.project.id !== null}
            onClose={props.onClose}
            title={"Delete project"}>
            <ConfirmDeleteProjectForm
                // key is not mandatory, because 'open' is unmounting form
                key={props.project?.id}
                project={props.project}
                isPending={props.isPending}
                error={props.error?.message}
                // copies modals onClose 'cause its alternative close dialog method
                onClose={props.onClose}
                onConfirm={props.onConfirm}
            />
        </Modal>
    )
}