import type {ProjectResponse} from "../../shared/api/types/project.ts";

type ConfirmDeleteProjectFormProps = {
    project: ProjectResponse
    onConfirm: () => void
    onClose: () => void;
    isPending?: boolean;
    error?: string;
}

export default function ConfirmDeleteProjectForm({project, onConfirm, onClose, isPending, error}: ConfirmDeleteProjectFormProps) {

    return (
        <div className="flex flex-col">

            <p>Project name: {project.name}</p>
            <p>Project key: {project.key}</p>
            <p>Are you sure you want to delete project and all its data?</p>

            {error && (
                <p role="alert" className="text-red-500">Error: {error}</p>
            )}

            <div className="flex pt-4 gap-5">
                <button className="app-button app-button--deny flex-1" type="button" disabled={isPending} onClick={onClose}>No, discard changes</button>
                <button className="app-button app-button--danger flex-1" type="button" disabled={isPending} onClick={onConfirm}>Yes, delete</button>
            </div>
        </div>
    )

}