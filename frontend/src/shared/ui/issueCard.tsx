import type {IssuePriority, IssueResponse, IssueType} from "../api/types/issue.ts";

type IssueCardProps = {
    issue: IssueResponse;
}

const typeStyles: Record<IssueType, string> = {
    TASK: "bg-sky-100 text-sky-800",
    BUG: "bg-rose-100 text-rose-800",
    STORY: "bg-violet-100 text-violet-800",
};

const priorityStyles: Record<IssuePriority, string> = {
    LOW: "text-green-700",
    MEDIUM: "text-amber-600",
    HIGH: "text-red-700",
};

export default function IssueCard({issue}: IssueCardProps) {

    return (
        <li className="flex flex-col w-full mt-2 p-2 issue-text
        border border-gray-300 rounded-lg"
            draggable
            onDragStart={(event) =>
            {
             event.dataTransfer.setData("text/plain", String(issue.id));
            }
        }
        >
            <p>{issue.title}</p>
            <div className="flex w-full justify-between mt-4">
                <span className={`rounded px-2 py-0.5 text-xs ${typeStyles[issue.type]}`}>
                    {issue.type}
                </span>
                <span className={`font-bold rounded px-2 py-0.5 text-xs ${priorityStyles[issue.priority]}`}>
                    {issue.priority}
                </span>
            </div>
        </li>
    )
}