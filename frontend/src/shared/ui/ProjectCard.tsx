import type {ProjectResponse} from "../api/types/project.ts";
import {Link} from "react-router";
import {EditIcon} from "./icons/EditIcon.tsx";
import {DeleteIcon} from "./icons/DeleteIcon.tsx";
import formatRelativeTime from "../lib/date/formatRelativeTime.ts";
import {formatDate} from "../lib/date/formatDate.ts";

type ProjectCardProps = {
    project: ProjectResponse;
    onEdit: () => void;
    onDelete: () => void;
}

export default function ProjectCard(projectCardProps: ProjectCardProps) {

    return (
        <div className="flex flex-col rounded-2xl p-4 bg-white shadow">
            <div className="flex items-center justify-between w-full mb-2">
                <h2 className="flex-1/2 font-semibold">
                    Name: <Link className="app-link"
                                to={`/projects/${projectCardProps.project.id}`}>{projectCardProps.project.name}</Link>
                </h2>
                <div className="flex items-center justify-end gap-2 w-full">
                    <button type="button" className="hover:text-blue-500 duration-100 cursor-pointer"
                            aria-label="Edit project" onClick={() => {
                        projectCardProps.onEdit()
                    }}>
                        <EditIcon/>
                    </button>
                    <button type="button" className="hover:text-red-500 duration-100 cursor-pointer"
                            aria-label="Delete project" onClick={() => {
                        projectCardProps.onDelete()
                    }}>
                        <DeleteIcon/>
                    </button>
                </div>
            </div>
            <hr className="border-gray-300"/>
            <div className="flex flex-col mt-4">
                <p>Key: {projectCardProps.project.key}</p>
                <p>Created at: {" "}
                    <time dateTime={projectCardProps.project.createdAt}>
                        {formatDate(projectCardProps.project.createdAt)}
                    </time>
                </p>
                <p>Updated:{" "}
                    <time dateTime={projectCardProps.project.updatedAt}>
                        {formatRelativeTime(projectCardProps.project.updatedAt)}
                    </time>
                </p>
            </div>

        </div>
    )
}
