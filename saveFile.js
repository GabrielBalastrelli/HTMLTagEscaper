const path = require("node:path");
const fs = require("node:fs/promises");
const escaperTagHtml = require("./escaperTagHtml.js");

module.exports = async function saveFile(inputFile, outputFile) {
  try {
    const fullPathInput = path.resolve(inputFile);
    const data = await fs.readFile(fullPathInput, "utf-8");
    const escapedFile = escaperTagHtml(data);

    const fullPathOutput = path.resolve(outputFile);

    await fs.writeFile(fullPathOutput, escapedFile, "utf-8");

    console.log(`Arquivo escapado com sucesso: \n ${fullPathOutput}`);
  } catch (err) {
    console.log(
      `Ocorreu um erro ao gravar o arquivo: \n ${err?.message} \n função de erro: saveFile`,
    );
    process.exit(1);
  }
};
