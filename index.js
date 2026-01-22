const username = document.getElementById("nome_de_usuario")
const password = document.getElementById("senha")
const form = document.getElementById("formulario")



form.addEventListener('submit', function(event){
    event.preventDefault()

    let username_value = username.value
    let password_value = password.value

    console.log(username_value, password_value)

    if(username_value === 'admin' && password_value === '1234'){
        console.log("Bem-vindo ao sistema")
        window.open("home.html")
    } else{
        form.style.borderColor = "Red"
        console.log("Falha")
    }

})