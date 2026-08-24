function enviarForms(){

    let contaCliente = new Object();

    contaCliente.nome = document.getElementById('nome').value 
    contaCliente.sobrenome = document.getElementById('sobrenome').value 
    contaCliente.nascimento = document.getElementById('nascimento').value 
    contaCliente.rg = document.getElementById('rg').value 
    contaCliente.cpf = document.getElementById('cpf').value 
    contaCliente.nacionalidade = document.getElementById('nacionalidade').value 
    contaCliente.naturalidade = document.getElementById('naturalidade').value 
    contaCliente.peso = document.getElementById('peso').value 
    contaCliente.email = document.getElementById('email').value 
    contaCliente.telefone = document.getElementById('telefone').value 
    

   

    let meuJSON = JSON.stringify(contaCliente)

    console.log(meuJSON)
    console.log(contaCliente.valueOf())
}