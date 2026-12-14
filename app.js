const path = require('node:path')
const saveFile = require("./saveFile.js");
const rl = require("./createInterface.js");

async function app() {
  const pathArgs = {};
  const header = `
  ---------------------
  HTML Tag Escaper v1.0
  ---------------------
  Argumentos não informados! Por favor, informe os caminhos dos arquivos para realizar o escape.`;

  process.argv.slice(2).forEach((arg, index, array) => {
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const value = array[index + 1];

      pathArgs[key] = value;
    }
  });

  let inputFile = "";
  let outPutFile = "";

  try {
    inputFile = pathArgs?.input;
    outPutFile = pathArgs?.output;

    if (inputFile?.trim() && outPutFile?.trim()) {
      await saveFile(inputFile, outPutFile);

      return 0;
    }

    console.log(header);

    if (!inputFile?.trim()) {
      inputFile = await rl.question(" Informe o arquivo de entrada: \n");

      if (!inputFile?.trim()) {
        throw new Error(" O arquivo de entrada é obrigatório.");
      }
    }

    const defaltOutPutFile = "escaped_" + path.basename(inputFile);

    if (!outPutFile?.trim()) {
      outPutFile = await rl.question(
        `Informe o nome do arquivo de saída (padrão: ${defaltOutPutFile}): \n`,
      );
    }

    if (!outPutFile?.trim()) {
      outPutFile = defaltOutPutFile;
    }

    await saveFile(inputFile, outPutFile);
  } catch (err) {
    console.log(`Erro ao executar o programa: \n${err?.message}.`);
    process.exit(1);
  } finally {
    rl.close();
  }
}

app();
