import { variables } from "../../config/variables.js";

export class DiscordService {
    constructor(){}


    async notificar(message: string, imageUrl?: string){
        
        const body = {
            content: message,
            embeds: [
                {image: { url:  imageUrl}}
            ]
        };

        


        const envio = await fetch(variables.DISCORD_WEBHOOK_URL!, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(body),
        });



        if(!envio.ok){
            console.log(`Error al enviar el mensaje a discord`);
            return false;
        }
        return true;
    }
}