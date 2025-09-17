let tii = document.querySelector(".text");
let tc = document.querySelector("#text-color");
let br = document.querySelector("#bg-result");
let bor = document.querySelector("#border-result");
let bow = document.querySelector("#border-width");
let bora = document.querySelector("#border-radius");
let result = document.querySelector(".result");
let rbg = document.querySelector(".r-bg");
let rtxt = document.querySelector(".r-txt");
let gen = document.querySelector("#gen");
gen.onclick = function () {
    rtxt.innerHTML = tii.value;
    let result_style = `
    background:${br.value};
    border-radius: ${bora.value}%;
    font-size: 70px;
    text-align: center;
    border: ${bow.value}px solid ${bor.value};
    padding: 20px;
    color: ${tc.value};
    `;
    result.style = result_style;
    let rtxt_style = `
    font-size: 50px;
    color: ${tc.value};
    `;
    rtxt.style = rtxt_style;
};
