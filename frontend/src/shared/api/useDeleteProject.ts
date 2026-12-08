import {useMutation} from "@tanstack/react-query";
import {deleteProject} from "./project-api.ts";
import {queryClient} from "./query-client.ts";


export function useDeleteProject() {

    return useMutation({

        mutationFn: deleteProject,
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["projects"]});
        }
    });
}