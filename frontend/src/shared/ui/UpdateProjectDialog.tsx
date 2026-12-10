import type {ProjectResponse} from "../api/types/project.ts";
import Modal from "./Modal.tsx";
import UpdateProjectForm from "../../pages/projects/UpdateProjectForm.tsx";

type UpdateProjectDialogProps = {
    project: ProjectResponse;
    onClose: () => void;
};

export default function UpdateProjectDialog({project, onClose}: UpdateProjectDialogProps) {
    return (
        <Modal open onClose={onClose} title="Update project">
            <UpdateProjectForm key={project.id} project={project} onUpdated={onClose}/>
        </Modal>
    );
}
