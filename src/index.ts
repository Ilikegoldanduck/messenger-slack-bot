import { App } from "@slack/bolt";
import { config } from "dotenv";
import { threadName } from "node:worker_threads";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('app_mention', async({event, say}) => {
        await say(`Hi! Use /mail to directly send <@${`U0AKAH5FNSX`}> a message! (Yes I know I pinged him directly trust me he doesn't care ;3)`);
    });

    app.command('/mail', async ({command, ack, respond, say}) => {
        await ack();

        const randNumber = Math.floor(Math.random() * 3) + 1;
        if (randNumber === 1) {
            await say(`<@${`U0AKAH5FNSX`}>! You got mail from <@${command.user_id}>: \n${command.text}`);
        } else if (randNumber === 2) {
            await say(`Wake up <@${`U0AKAH5FNSX`}>! <@${command.user_id}> just sent you something: \n${command.text}`);
        } else {
            await say(`<@${command.user_id}> sent you something, <@${`U0AKAH5FNSX`}>: \n${command.text}`);
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running');
})();
