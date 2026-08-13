require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  Events,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

const path = require("path");

const imagemAlta = path.join(__dirname, "imagens", "lucky.png");
const imagemBaixa = path.join(__dirname, "imagens", "unlucky.png");

client.once(Events.ClientReady, () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === "bencao") {
      const valor = Math.floor(Math.random() * 101);
      const imagem = valor > 50 ? imagemAlta : imagemBaixa;
  
      const texto = valor > 50
        ? `Splop! ploc! ploct! plop! DoctorXP lhe abençoa com ${valor}%`
        : `Swooish! fuiiim! vuum! zum! as skills de DoctorXP estão enfraquecidas e o máximo que foi lhe abençoado é de ${valor}%`;
  
      await interaction.reply({
        content: texto,
        files: [imagem]
      });
    }
  }  
});

client.login(process.env.TOKEN);