import type { GithubIssuePayload } from "../../interfaces/github-issue.interface.js";
import type { GitHubStarPayload } from "../../interfaces/github-start.interfece.js";

export class GithubService{
    constructor(){}


    onStar(payload: GitHubStarPayload): string {
        const { action, sender, repository} = payload;

        return `El usuario ${sender.login} realizo la accion [${action}] de una estrella en el repositorio ${repository.full_name}`;
    }


    onIssue(payload: GithubIssuePayload): string {
        const { action, issue} = payload;

        if( action === 'opened')
            return `Un issue fue creado con el titulo de ${issue.title}`;

        if (action === 'closed')
            return `Un issue fue eliminado por el usuario ${issue.user.login}`;

        if (action === 'reopened')
            return `Un issue fue reabierto por el usuario ${issue.user.login}`;

        return `Accion desconocida: ${action}`;
    }
}