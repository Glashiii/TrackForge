import type {IssueResponse} from "../api/types/issue.ts";

type IssueCardProps = {
    issue: IssueResponse;
}

export default function IssueCard({issue}: IssueCardProps) {

    return (
        <li className="flex flex-col w-full items-center mt-2 p-2 issue-text
        border border-gray-300 rounded-lg">
            <p>{issue.title}</p>
        </li>
    )
}