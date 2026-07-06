   const box = document.getElementById("textBox");

    function toUpper(){
        box.value = box.value.toUpperCase();
    }

    function toLower(){
        box.value = box.value.toLowerCase();
    }

    function trimText(){
        box.value = box.value.trim();
    }

    function clearText(){
        box.value = "";
    }

    function toggleMode(){
    document.body.classList.toggle("dark");
    const btn = document.querySelector(".toggle-btn");
    if(document.body.classList.contains("dark")){
        btn.textContent = "Light";
    } else {
        btn.textContent = "Dark";
    }
}