const loginForm = document.querySelector("form")

loginForm.addEventListener('submit', function(e) {
    e.preventDefault()

    const loginFormData = new FormData(loginForm)


    const name = loginFormData.get('astronaut-name')
    console.log(name)

    const email = loginFormData.get('astronaut-email')
    console.log(email)

    const password = loginFormData.get('password')
    console.log(password)
})
