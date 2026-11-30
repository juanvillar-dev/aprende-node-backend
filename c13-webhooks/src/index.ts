import env from 'env-var';
import express from 'express';
import { variables } from './config/variables.js';
import { GithubController } from './presentation/github/controller.js';
import { GithubSha256Middleware } from './presentation/middlewares/github-sha256.middleware.js';



(()=>{
    main();
})()



function main() {
    const app = express();

    app.use(express.json())
    app.use(GithubSha256Middleware.verifyGithubSignature);

    const gitController = new GithubController();
    app.post('/api/github', gitController.webhookHandler);


    app.listen(variables.SERVER_PORT, () => console.log(`Server running in port ${variables.SERVER_PORT}`));

}