require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const cron = require("node-cron");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("clientReady", () => {
  console.log(`Bot Ready : ${client.user.tag}`);

  cron.schedule(
    "0 10 * * 3",
    async () => {
      console.log("run cron");
      const channelIds = process.env.CHANNEL_IDS.split(",");

      for (const id of channelIds) {
        const channel = await client.channels.fetch(id);
        await channel.send({
          poll: {
            question: {
              text: "Come To Papa Strahd (Curse Of Strahd Campaign)**\n\n Apakah Kita Sesi Sabtu Ini",
            },
            answers: [
              { text: "yeahhhh" },
              { text: "nope" },
              { text: "mungkin?? (maybe)" },
            ],
            duration: 72,
            allowMultiselect: false,
          },
        });
      }
    },
    {
      timezone: "Asia/Jakarta",
    },
  );
});

client.login(process.env.TOKEN);
