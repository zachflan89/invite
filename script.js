const darkr = document.querySelector("#darkr");
darkr?.addEventListener("click", function()  {
    document.body.classList.toggle("dark")
});
const name1 = document.querySelector("#name")
const nameBtn = document.querySelector("#name-btn");
const thanks = document.querySelector("#thanks")
nameBtn?.addEventListener("click", function(event){
    event.preventDefault();
    const typed = name1.value;
    thanks.textContent = "Thanks " + typed
})
