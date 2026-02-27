import promptSync from "prompt-sync";


const prompt = promptSync();
let itens: string[] = [];
let opt: number;
let item: string = "";

console.log("---GESTOR DE ESTOQUE---");

do {
    console.log("1 - Adicionar itens\n2 - Listar itens\n3 - Remover itens");
    opt = Number(prompt("SELECIONE UMA OPÇÃO(apenas o numero, 0 para sair):"));

    switch (opt) {
        case 1:
            console.log("--ADICIONANDO ITENS--\nDigite VOLTAR para voltar pro menu anterior.\n")
            do {
                itens.push(prompt("Digite o nome do item a ser adicionado:"))
            } while (item != "VOLTAR");
            break;
        case 2:
            console.log("--LISTANDO ITENS--");
            for (let i = 0; i < itens.length; i++) {
                console.log(`${i} - ${itens[i]}\n`)
            }
            break;
        case 3:
            console.log("--REMOVENDO ITENS--\nDigite VOLTAR para voltar pro menu anterior.");
            let posItem:number = -1;
            do{
                item = (prompt("Digite o nome do item a ser removido:"))
                if(item == "VOLTAR"){
                    break;
                }
                posItem = itens.indexOf(item);
                itens.splice(posItem,1);
                if(posItem == -1){
                    console.log("Item não encontrado");
                }
            }while(item != "VOLTAR")
            break;
        default:
            console.log("--SAINDO...--");
            break;
    }
} while (opt != 0)