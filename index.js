require("dotenv").config();

const TOKEN = process.env.TOKEN;

const { 
    Client, 
    GatewayIntentBits, 
    Partials 
} = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions
    ],
    partials: [
        Partials.Message,
        Partials.Channel,
        Partials.Reaction
    ]
});

client.once("clientReady", (client) => {
    console.log(`Bot online como ${client.user.tag}`);
});
client.on("messageCreate", async (message) => {
    if (message.content === "chooseRoles") {
        const sentMessage = await message.channel.send(
            "BIP BOOP, PREPARANDO PRA MINERAR BITCOINS 🤖\n\n\ Em qual projeto você quer entrar? \n\n🔵 GoLang\n🟣 BraipUI\n⚫ Remover cargos"
        );
        await sentMessage.react("🔵");
        await sentMessage.react("🟣");
        await sentMessage.react("⚫");
    }
});

client.on("messageReactionAdd", async (reaction, user) => {
    if (user.bot) return;
    if (reaction.partial) {
        await reaction.fetch();
    }

    const guild = reaction.message.guild;
    const member = await guild.members.fetch(user.id);

    const roleGolang = guild.roles.cache.find(role => role.name === "Golang");
    const roleBraipUI = guild.roles.cache.find(role => role.name === "BraipUI");

    if (reaction.emoji.name === "🔵") {
        if (roleGolang) await member.roles.add(roleGolang);
    }
    if (reaction.emoji.name === "🟣") {
        if (roleBraipUI) await member.roles.add(roleBraipUI);
    }
    if (reaction.emoji.name === "⚫") {
        if (roleGolang) await member.roles.remove(roleGolang);
        if (roleBraipUI) await member.roles.remove(roleBraipUI);
    }
});

client.login(TOKEN);
