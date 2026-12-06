import type {ProjectResponse, ProjectUpdateRequest} from "../../shared/api/types/project.ts";
import {useMutation} from "@tanstack/react-query";
import {useState} from "react";
import {updateProject} from "../../shared/api/project-api.ts";
import {queryClient} from "../../shared/api/query-client.ts";

type UpdateProjectFormProps = {
    project: ProjectResponse
    onUpdated: () => void;
}

export default function UpdateProjectForm({project, onUpdated}: UpdateProjectFormProps) {

    const [projectName, setProjectName] = useState<string>(project.name);
    const [projectDescription, setProjectDescription] = useState<string>(project.description ? project.description : "");
    const [validationError, setValidationError] = useState<string | null>(null);
    const updateMutation = useMutation({
            mutationFn: (request: ProjectUpdateRequest) => updateProject(project.id, request),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: ['projects'],
                });

                setProjectName("");
                setProjectDescription("");

                onUpdated();
            }
        }
    )

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (updateMutation.isPending) return

        setValidationError(null);
        updateMutation.reset();

        try {
            if (projectName.trim() === "") {
                setValidationError("Project name is required");
                return;
            }


            updateMutation.mutate({
                name: projectName,
                description: projectDescription
            })


        } catch (error) {
            if (error instanceof Error) {
                setValidationError(error.message);
            } else {
                setValidationError("An unexpected error occurred")
            }
        }

    }

    return (
        <div>
            <form className={"app-form"} onSubmit={handleSubmit}>
                <label htmlFor="editProjectName">Name:</label>
                <input className="app-input roun" id="editProjectName" type="text" value={projectName} maxLength={100} required placeholder={"Name"}
                       onChange={(e) => setProjectName(e.target.value)}/>
                <p>Key:</p>
                <p className="app-input opacity-25" title={"Project key cannot be changed"}>
                   {project.key}
                </p>
                <label htmlFor="editProjectDescription">Description:</label>
                <textarea className="app-input" id="editProjectDescription" rows={4} value={projectDescription}
                          maxLength={255} placeholder={"Description"}
                          onChange={(e) => setProjectDescription(e.target.value)}/>

                <button className="app-button app-button--primary" type="submit" disabled={updateMutation.isPending}>Confirm changes</button>
            </form>

            {validationError && (
                <p role={"alert"}>{validationError}</p>
            )}

            {updateMutation.isError && (
                <p role="alert">{updateMutation.error.message}</p>
            )}
        </div>
    )

}
