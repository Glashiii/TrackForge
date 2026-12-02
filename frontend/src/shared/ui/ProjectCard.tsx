import type {ProjectResponse} from "../api/types/project.ts";
import {Link} from "react-router";

type ProjectCardProps = {
    project: ProjectResponse;
    onEdit: () => void;
    onDelete: () => void;
}

export default function ProjectCard(projectCardProps: ProjectCardProps ) {

    return (
        <div className="flex flex-col rounded-2xl p-4 bg-white shadow">
            <h2>
                Name: <Link className="app-link" to={`/projects/${projectCardProps.project.id}`}>{projectCardProps.project.name}</Link>
            </h2>
            <p>Key: {projectCardProps.project.key}</p>
            <button className="app-button" onClick={() => {projectCardProps.onEdit()}}>Edit</button>
            <button className="app-button" onClick={() => {projectCardProps.onDelete()}}>Delete</button>
        </div>
    )
}