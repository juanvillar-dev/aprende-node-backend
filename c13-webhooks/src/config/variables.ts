import env from 'env-var';


try {
    process.loadEnvFile();
} catch (error) {}


export const variables = {
    SERVER_PORT: env.get('NODE_ENV').default(8080).asPortNumber(),
    DISCORD_WEBHOOK_URL: env.get('DISCORD_WEBHOOK_URL').asString(),
    SECRET_KEY : env.get('SECRET_KEY').asString(),
}