const fs = require('node:fs/promises')
const readline = require('node:readline/promises')
const path = require('node:path')
const escaperTagHtml = require('./escaperTagHtml.js')

const rl = readline.createInterface({
    input : process.stdin,
    output: process.stdout
})

async function saveFile(inputFile, outputFile) {
    try {
        const fullPathInput = path.resolve(inputFile)
        const data = await fs.readFile(fullPathInput, 'utf-8')
        const escapedFile = escaperTagHtml(data)
        
        const fullPathOutput = path.resolve(outputFile)

        await fs.writeFile(fullPathOutput, escapedFile, 'utf-8')        

        console.log(`Arquivo escapado com sucesso: \n ${fullPathOutput}`)
    } catch(err){
        console.log(`Ocorreu um erro ao gravar o arquivo: ${err?.message}`)
        process.exit(1)
    }
}

async function  app(){
    const pathArgs = {}

    process.argv.slice(2).forEach((arg, index, array) => {
        if(arg.startsWith('--')){
            const key = arg.slice(2)
            const value = array[index + 1]

            pathArgs[key] = value
        }
    }) 

    const isEmpty = Object.keys(pathArgs).length === 0 
   
    try{
        if(!isEmpty){
        const inputFile = pathArgs?.input
        let outPutFile = pathArgs?.output
        
        if(!inputFile?.trim()) throw new Error('Informe um nome válido para o arquivo de entrada.')
        
        if(!outPutFile?.trim()){
            outPutFile = await rl.question('Informe o nome do arquivo de saída: ')
            
            if(!outPutFile?.trim()){
               throw new Error('Não foi informado um nome para o arquivo.')
            }
        }

       await saveFile(inputFile, outPutFile)
     }
    } catch(err){
        console.log(`Erro ao executar o programa: \n${err?.message}`)
        process.exit(1)
    } finally{
        rl.close()
    }
}

app()