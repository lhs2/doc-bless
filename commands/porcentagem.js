const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("bencao")
    .setDescription("Descubra aqui o quanto o DoctorXP poderá lhe abençoar para os seus refinos!"),
};