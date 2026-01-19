const btn = document.getElementById("btn");
btn.addEventListener("click",(e) => {
    if (e.target.tagName=== "BUTTON"){
        alert(' Hi Eva!');
    }
});