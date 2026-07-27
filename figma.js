function validateLogin(){
    let login = document.getElementById("login").value.trim();
    let password = document.getElementById("password").value.trim();

    document.getElementById("loginError").textContent = "";
    document.getElementById("passwordError").textContent = "";

    if(login === "") {
        document.getElementById("loginError").textContent = "Login required";
    }

    if(password === "") {
        document.getElementById("passwordError").textContent = "Password required";
    }
}
// const remember = document.getElementById("remember");

// remember.addEventListener("change", () => {
//     console.log(
//         remember.checked
//             ? "Remember Me On"
//             : "Remember Me OFF"
//     );
// });
