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
    const accessToken = useSessionStore((state) => state.tokens?.accessToken)
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
    const [deletingProjectId, setDeletingProjectId] = useState<number | null>(null);

    const projectsQuery = useQuery({
        queryKey: ["projects"],
        queryFn: () => {
            if (!accessToken) {
                throw new Error("No token provided");
            }
            return getProjects(accessToken)
        },
        enabled: Boolean(status === "authenticated" && accessToken),
    });

    const deleteMutation = useMutation({

        mutationFn: (projectId: number) => {
            if (!accessToken) {
                throw new Error("No access token")
            }

            return deleteProject(projectId, accessToken);
        },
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
        <div className="flex-col">
            <header
                className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between pt-4 pb-4">
                <h1 className="font-bold">Projects</h1>
                <button className="hover:text-blue-600 duration-150" type="button"
                        onClick={() => setIsCreateOpen(true)}>
                    Create project
                </button>
            </header>


            <div className="flex-col">
                {projectsQuery.isPending ? (
                    <p>Projects are loading...</p>
                ) : projectsQuery.isError ? (
                    <p>{projectsQuery.error.message}</p>
                ) : projectsQuery.data.length === 0 ? (
                    <p>No projects yet</p>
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