function signup(){
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const user = {
            name:name,
            email:email,
            password:password
        };

        localStorage.setItem("userData", JSON.stringify(user));

        document.getElementById("msg").textContent = 
        "Account created successfully ";
    }
   