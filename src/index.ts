import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('app_mention', async({event, say}) => {
        await say(`Hi!`);
    });

    app.command('/mail', async ({command, ack, respond, say}) => {        
        await say(`real`)

        await ack();

        await respond(`${command.text}`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running');
})();
