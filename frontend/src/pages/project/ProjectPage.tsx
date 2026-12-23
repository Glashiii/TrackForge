import {Link, useNavigate, useParams} from "react-router";
import {useQuery} from "@tanstack/react-query";
import {getProjectById} from "../../shared/api/project-api.ts";
import {useSessionStore} from "../../shared/auth/session-store.ts";
import {ApiError} from "../../shared/api/http.ts";
import {useDeleteProject} from "../../shared/api/useDeleteProject.ts";
import DeleteProjectDialog from "../../shared/ui/DeleteProjectDialog.tsx";
import UpdateProjectDialog from "../../shared/ui/UpdateProjectDialog.tsx";
import {useState} from "react";
import {getBoard} from "../../shared/api/board-api.ts";
import {getIssues} from "../../shared/api/issues-api.ts";
import BoardColumn from "./BoardColumn.tsx";
import type {IssueMoveRequest} from "../../shared/api/types/issue.ts";
import {useMoveIssue} from "../../shared/api/useMoveIssue.ts";

export default function ProjectPage() {

    const navigate = useNavigate();
    const status = useSessionStore((state) => state.status)
    const projectId = useParams().projectId;
    const projectNumberId = Number(projectId);
    const isValidProjectId = (projectNumberId > 0 && Number.isSafeInteger(projectNumberId));
    const moveIssueMutation = useMoveIssue();
    const deleteMutation = useDeleteProject();
    const [isDeletingModal, setIsDeletingModal] = useState(false);
    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);

    const projectQuery = useQuery({
        queryKey: ["project", projectNumberId],
        queryFn: () => {
            if (!isValidProjectId) {
                throw new Error("Invalid project id");
            }

            return getProjectById(projectNumberId);
        },
        enabled: status === "authenticated" && isValidProjectId,
    });

    const boardQuery = useQuery(
        {
            queryKey: ["board", projectNumberId],
            queryFn: () => {
                if (!isValidProjectId) {
                    throw new Error("Invalid project id");
                }

                return getBoard(projectNumberId);
            },
            enabled: status === "authenticated" && isValidProjectId && projectQuery.isSuccess,
        }
    );

    const issuesQuery = useQuery(
        {
            queryKey: ["issues", projectNumberId],
            queryFn: () => {
                if (!isValidProjectId) {
                    throw new Error("Invalid project id");
                }

                return getIssues(projectNumberId);
            },
            enabled: status === "authenticated" && isValidProjectId && projectQuery.isSuccess,
        }
    );

    const issues = issuesQuery.data ?? [];

    const error = projectQuery.error;
    const projectName = projectQuery.data?.name ?? "Project";
    const project = projectQuery.data


    const handleDeleteProject = () => {
        if (deleteMutation.isPending) return
        deleteMutation.mutate(projectNumberId,
            {
                onSuccess: () => navigate('/projects')
            }
        );
    }

    const handleIssueDrop = (issueId: number, targetColumnId: number) => {
        // same column case
        if (issues.find((issue) => issue.id === issueId)?.columnId === targetColumnId) {
            return;
        }

        const issuesInColumn = issues.filter(issue => issue.columnId === targetColumnId);

        const request: IssueMoveRequest = {
            columnId: targetColumnId,
            position: issuesInColumn.length + 1,
        }

        moveIssueMutation.mutate(
            {
                projectId: projectNumberId,
                issueId: issueId,
                request: request
            }
        )
    }

    return (
        <div
            className="flex flex-1 flex-col w-full h-screen mt-4 rounded-2xl shadow p-4 lg:max-w-[67%] mx-auto bg-white">
            <div className="flex w-full  justify-between pt-4 pb-6">
                <h1 className="font-bold text-2xl wrap-anywhere">{projectName}</h1>
                <Link className="app-link text-2xl" to={"/projects"}>Back</Link>
            </div>

            <div className="flex flex-col">

                {!isValidProjectId ? (
                        <p>Not valid project id</p>
                    ) :
                    projectQuery.isLoading ? (
                        <p>Project is loading...</p>
                    ) : projectQuery.isError ? (
                            (error instanceof ApiError && error.status === 404) ?
                                (
                                    <p>Project not found</p>
                                ) :
                                (
                                    <p>{projectQuery.error.message}</p>
                                )

                        ) :
                        (
                            <div className="flex flex-col">
                                <p>Project key: {projectQuery.data?.key}</p>
                                <p className="whitespace-pre-wrap wrap-anywhere">Project
                                    description: {projectQuery.data?.description ? projectQuery.data?.description : "No description"} </p>
                                <button type="button" onClick={() => setEditingProjectId(projectNumberId)}>Edit</button>
                                <button disabled={deleteMutation.isPending} onClick={() => {
                                    setIsDeletingModal(true)
                                }}>Delete
                                </button>
                            </div>

                        )}
            </div>

            {projectQuery.isSuccess && (
                <div>
                    {boardQuery.isPending ? (
                        <p role="status" className="text-center">Board is loading...</p>
                    ) : boardQuery.isError ? (
                        <p role="alert" className="text-center">{boardQuery.error.message}</p>
                    ) : (
                        <>
                            {issuesQuery.isPending && (
                                <p role="status" className="text-center">Issues are loading...</p>
                            )}
                            {issuesQuery.isError && (
                                <p role="alert" className="text-center">{issuesQuery.error.message}</p>
                            )}
                            <ul className="flex gap-4 mt-4">
                                {boardQuery.data?.columns.map((column) => {
                                    const columnIssues = issues
                                        .filter((issue) => issue.columnId === column.id)
                                        .sort((a, b) => a.position - b.position);

                                    return <BoardColumn  key={column.id} column={column} issues={columnIssues} onIssueDrop={handleIssueDrop}/>;
                                })}
                            </ul>
                        </>
                    )}
                </div>
            )}

            {project && project.id === editingProjectId && (
                <UpdateProjectDialog project={project} onClose={() => setEditingProjectId(null)}/>
            )}

            {(isDeletingModal && project) && (
                <DeleteProjectDialog project={project}
                                     onConfirm={handleDeleteProject}
                                     onClose={() => {
                                         setIsDeletingModal(false);
                                     }}
                                     isPending={deleteMutation.isPending}
                                     error={deleteMutation.error}/>
            )}

        </div>
    )
}
