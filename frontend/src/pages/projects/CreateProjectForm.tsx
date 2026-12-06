import {type FormEvent, useState} from "react";
import {useMutation} from "@tanstack/react-query";
import {createProject} from "../../shared/api/project-api.ts";
import {queryClient} from "../../shared/api/query-client.ts";

type CreateProjectFormProps = {
    onCreated: () => void;
};

export default function CreateProjectForm({onCreated}: CreateProjectFormProps) {

    const [projectName, setProjectName] = useState<string>("");
    const [projectKey, setProjectKey] = useState<string>("");
    const [projectDescription, setProjectDescription] = useState<string>("");
    const [validationError, setValidationError] = useState<string | null>(null);
    const createMutation = useMutation({
        mutationFn: createProject,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['projects'],
            });

            setProjectName("");
            setProjectKey("")
            setProjectDescription("");

            onCreated();
        },


    })

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (createMutation.isPending) return

        setValidationError(null);
        createMutation.reset();

        try {
            if (projectName.trim() === "") {
                setValidationError("Project name is required");
                return;
            }

            if (!projectKey.match(/^[A-Z][A-Z0-9]{1,9}$/)) {
                setValidationError("Project key not correct. Example DEMO1 ");
                return;
            }

            createMutation.mutate({
                name: projectName,
                key: projectKey,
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
            <form className="app-form" onSubmit={handleSubmit}>
                <label htmlFor="projectName">Name:</label>
                <input className="app-input" id="projectName" type="text" value={projectName}
                       maxLength={100} required placeholder={"Name"}
                       onChange={(e) => setProjectName(e.target.value)}/>
                <label htmlFor="projectKey">Key:</label>
                <input className="app-input" id="projectKey" type="text" aria-describedby="project-key-hint" value={projectKey} required
                       placeholder={"Key"}
                       onChange={(e) => setProjectKey(e.target.value)}/>
                <p id="project-key-hint" className="text-sm text-gray-400">
                    Use 2–10 characters. Start with A–Z, then use A–Z or 0–9.
                    Example: DEMO1.
                </p>
                <label htmlFor="projectDescription">Description:</label>
                <textarea className="app-input" id="projectDescription" rows={4} value={projectDescription}
                          maxLength={255} placeholder={"Description"}
                          onChange={(e) => setProjectDescription(e.target.value)}/>

                <button className="app-button app-button--primary mt-4" type="submit" disabled={createMutation.isPending}>Create</button>
            </form>

            {validationError && (
                <p role={"alert"}>{validationError}</p>
            )}

            {createMutation.isError && (
                <p role="alert">{createMutation.error.message}</p>
            )}
        </div>
    )

}
