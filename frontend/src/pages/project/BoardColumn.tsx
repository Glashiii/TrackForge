import type {BoardColumnResponse} from "../../shared/api/types/board.ts";
import type {IssueResponse} from "../../shared/api/types/issue.ts";
import IssueCard from "../../shared/ui/issueCard.tsx";

type BoardColumnProps = {
    column: BoardColumnResponse,
    issues: IssueResponse[],
    onIssueDrop: (issueId: number, targetColumnId: number) => void
};


export default function BoardColumn({column, issues, onIssueDrop}: BoardColumnProps) {
    return (
        <li className="flex-1 flex flex-col items-center space-x-2 shadow border border-gray-300 p-4 rounded-2xl"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                event.preventDefault();
                const issueId = event.dataTransfer.getData("text/plain");
                // console.log({issueId, targetColumnId: column.id});
                if (issueId) {
                    onIssueDrop(Number(issueId), column.id);
                }
            }
            }
        >
            <div className="flex flex-col items-center w-full mb-2">
                <h3 className="font-semibold">{column.name}</h3>
                <hr className="border-gray-400 w-full"/>
            </div>
            <ul>
                {issues.map(issue => (
                    <IssueCard key={issue.id} issue={issue}></IssueCard>
                ))}
            </ul>
        </li>
    )
}