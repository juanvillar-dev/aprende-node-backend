import type { Request, Response } from "express";
import { GithubService } from "../services/github.service.js";
import { DiscordService } from "../services/discord.service.js";
import { error } from "node:console";

export class GithubController {
    constructor(
    private readonly githubService = new GithubService(),
    private readonly discordService = new DiscordService(),
){}

    
    webhookHandler = (req: Request, res: Response) => {
        const githubEvent = req.header('x-github-event');
        const payload = req.body;

        let message : string;
        let image : string = payload.sender.avatar_url;

        switch(githubEvent){
            case 'star':
                message = this.githubService.onStar(payload);
            break;

            case 'issues':
                message = this.githubService.onIssue(payload);
            break;

            default:
                message = `Evento desconocido: ${githubEvent}`;
        }


        this.discordService.notificar(message, image)
            .then(()=>res.status(202).send('envio exitoso'))
            .catch((error)=>{
                res.status(500).json({error: 'internal server error'})
                console.log(error);
            });
    }
}


