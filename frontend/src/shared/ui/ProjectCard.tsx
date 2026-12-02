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
            <h2>Name: {projectCardProps.project.name}</h2>
            <p>Key: {projectCardProps.project.key}</p>
            <Link className="app-link" to={`/projects/${projectCardProps.project.id}`}>Go to project {projectCardProps.project.name}</Link>
            <button className="app-button" onClick={() => {projectCardProps.onEdit()}}>Edit</button>
            <button className="app-button" onClick={() => {projectCardProps.onDelete()}}>Delete</button>
        </div>
    )
}