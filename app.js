let inp = document.querySelector(".input_email");
let btn_send = document.querySelector(".btn_send");
let item = document.querySelector(".item");
let btn_get = document.querySelector(".btn_get");
let btn_xoa = document.querySelector(".btn_xoa");
let btn_color = document.querySelector(".btn_color");
let section_content = document.querySelector(".section-content");
let popup = document.querySelector(".popup");
let okk = document.querySelector(".agree");
let clearall = document.querySelector(".btn_clearall");
let tmp = ``;
let count = 0;
let sl = 0;
clearall.addEventListener("click", xoa_all);
okk.addEventListener("click", doiTrangThai);
btn_send.addEventListener("click", setlocal);
btn_color.addEventListener("click", doimau);
function setlocal() {
    ++count;
    tmp += `${count}. ${inp.value}`;
    tmp += `\n`;
    
    localStorage.setItem("email", inp.value);
    section_content.innerText = tmp;
}
btn_xoa.addEventListener("click", xoa);
btn_xoa.addEventListener("mouseenter", doi1);
function doi1() {
    btn_xoa.classList.add("vien");
}
btn_xoa.addEventListener("mouseleave", doi2);
function doi2() {
    btn_xoa.classList.remove("vien");
}

btn_send.addEventListener("mouseenter", doi3);
function doi3() {
    btn_send.classList.add("vien");
}
btn_send.addEventListener("mouseleave", doi4);
function doi4() {
    btn_send.classList.remove("vien");
}
btn_get.addEventListener("mouseenter", doi5);
function doi5() {
    btn_get.classList.add("vien");
}
btn_get.addEventListener("mouseleave", doi6);
function doi6() {
    btn_get.classList.remove("vien");
}
clearall.addEventListener("mouseenter", doi7);
function doi7() {
    clearall.classList.add("vien");
}
clearall.addEventListener("mouseleave", doi8);
function doi8() {
    clearall.classList.remove("vien");
}
btn_color.addEventListener("mouseenter", doi9);
function doi9() {
    btn_color.classList.add("vien");
}
btn_color.addEventListener("mouseleave", doi10);
function doi10() {
    btn_color.classList.remove("vien");
}














//
function xoa() {
    // item.classList.add("hide");
    item.style.display = "none";
    popup.style.display = "flex";
    inp.value = "";
    // alert("ĐÃ XÓA!");
}
function doiTrangThai() {
    item.style.display = "flex";
    popup.style.display = "none";
}
function xoa_all() {
    section_content.innerText = "";
    inp.value = "";
}
inp.addEventListener("mouseenter", doimauVien);
function doimauVien() {
    inp.classList.add("vien");
    inp.classList.add("mausacvien");
}

inp.addEventListener("mouseleave", doimauVien1);
function doimauVien1() {
    inp.classList.remove("vien");
    inp.classList.remove("mausacvien");
}
function doimau() {
    ++sl;
    if (sl%2 !== 0) {
        section_content.classList.add("mausacvien");
    }
    else {
        section_content.classList.remove("mausacvien");
    }
}