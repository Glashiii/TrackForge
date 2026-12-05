import {useSessionStore} from "../../shared/auth/session-store.ts";
import {useMutation, useQuery} from "@tanstack/react-query";
import {deleteProject, getProjects} from "../../shared/api/project-api.ts";
import CreateProjectForm from "./CreateProjectForm.tsx";
import {useState} from "react";
import Modal from "../../shared/ui/Modal.tsx";
import UpdateProjectForm from "./UpdateProjectForm.tsx";
import ProjectCard from "../../shared/ui/ProjectCard.tsx";
import {queryClient} from "../../shared/api/query-client.ts";
import ConfirmDeleteProjectForm from "./ConfirmDeleteProjectForm.tsx";

export default function ProjectsPage() {

    const status = useSessionStore((state) => state.status)
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
    const [deletingProjectId, setDeletingProjectId] = useState<number | null>(null);

    const projectsQuery = useQuery({
        queryKey: ["projects"],
        queryFn: getProjects,
        enabled: status === "authenticated",
    });

    const deleteMutation = useMutation({

        mutationFn: deleteProject,
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["projects"]});
            setDeletingProjectId(null);
        }
    });

    function handleConfirmDelete() {
        if (deletingProjectId === null || deleteMutation.isPending) return

        deleteMutation.mutate(deletingProjectId)
    }

    const editingProject = projectsQuery.data?.find(
        (project) => project.id === editingProjectId,
    )

    const deletingProject = projectsQuery.data?.find(
        (project) => project.id === deletingProjectId,
    )


    return (
        <div className="flex flex-col">
            <header
                className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between pt-4 pb-4">
                <h1 className="font-bold">Projects:</h1>
                <button className="app-button app-button--primary" type="button"
                        onClick={() => setIsCreateOpen(true)}>
                    Create project
                </button>
            </header>


            <div className="flex flex-col">
                {projectsQuery.isPending ? (
                    <p role="status" className="text-center">Projects are loading...</p>
                ) : projectsQuery.isError ? (
                    <p role="alert" className="text-center">{projectsQuery.error.message}</p>
                ) : projectsQuery.data.length === 0 ? (
                    <div className="flex flex-col w-full items-center">
                        <h3>No project yet</h3>
                        <div className="flex flex-row gap-2">
                            <p>Let's create new project!</p>
                            <button className="app-link" type="button"
                                    onClick={() => setIsCreateOpen(true)}>
                                Create project
                            </button>
                        </div>

                    </div>
                ) : (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projectsQuery.data.map((project) => (
                            <li key={project.id}>
                                <ProjectCard project={project}
                                             onEdit={() => setEditingProjectId(project.id)}
                                             onDelete={() => setDeletingProjectId(project.id)}
                                />
                            </li>
                        ))}
                    </ul>

                )}
            </div>


            <Modal
                open={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                title="Create project"
            >
                <CreateProjectForm onCreated={() => setIsCreateOpen(false)}/>
            </Modal>


            {editingProject && (
                <Modal
                    open={editingProjectId !== null}
                    onClose={() => setEditingProjectId(null)}
                    title={"Update project"}>
                    <UpdateProjectForm
                        // key is not mandatory, because 'open' is unmounting form
                        key={editingProject?.id}
                        project={editingProject}
                        onUpdated={() => setEditingProjectId(null)}/>
                </Modal>
            )}

            {deletingProject && (
                <Modal
                    open={deletingProjectId !== null}
                    onClose={() => setDeletingProjectId(null)}
                    title={"Delete project"}>
                    <ConfirmDeleteProjectForm
                        // key is not mandatory, because 'open' is unmounting form
                        key={editingProject?.id}
                        project={deletingProject}
                        isPending={deleteMutation.isPending}
                        error={deleteMutation.error?.message}
                        onClose={() => setDeletingProjectId(null)}
                        onConfirm={(handleConfirmDelete)}
                    />
                </Modal>
            )}

        </div>
    )
}
