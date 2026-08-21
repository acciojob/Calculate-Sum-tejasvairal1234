const n1 = document.querySelector("#n1");
const n2 = document.querySelector("#n2");
const btn = document.querySelector("#sum_btn");
const sum = document.querySelector("#sum");

btn.addEventListener("click", () => {
    sum.innerHTML = Number(n1.value) + Number(n2.value);
});
