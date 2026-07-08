require("dotenv").config();

const {Client, GatewayIntentBits} = 
require('discord.js');

const { getAnnouncements } = require("./calendar");

const cron = require("node-cron");

const createNewsMessage = require("./message");

const checkAlerts = require("./alerts");

const client = new Client ({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

async function sendDailyNews() {

    let events;

    try {
        events = await getAnnouncements();
    } catch (error){
        console.error("Failed to get announcements:", error);
        return;
    }

    events.sort((a,b) => {
        return a.time.localeCompare(b.time);
    });

    if (events.length === 0) {
        console.log("No news today");
        return;
    }


    const channel = await client.channels.fetch(
        process.env.CHANNEL_ID
    );


    await channel.send(
        createNewsMessage(events)
    );

}



async function checkNewsAlerts() {

    let events;

    try {
        events = await getAnnouncements();
    } catch (error) {
        console.error("Failed to get announcements:", error);
        return;
    }

    const alerts = checkAlerts(events);


    if (alerts.length === 0) {
        return;
    }


    const channel = await client.channels.fetch(
        process.env.CHANNEL_ID
    );


    await channel.send(
        "✍🏻 15 MINUTES ALERT\n\n" +
        createNewsMessage(alerts)
    );

}

client.once('clientReady', async() => {
    console.log('Bot is online!');

    cron.schedule("* * * * *", async () => {
        await checkNewsAlerts();
    }, {
        timezone:"Europe/Kyiv"
    });

    cron.schedule("* * * * *", async () => {
        await sendDailyNews();
    }, {
        timezone:"Europe/Kyiv"
    });

});

client.login(process.env.DISCORD_TOKEN);

