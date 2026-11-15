const book=document.getElementById("book");
const status=document.getElementById("status");
let page=0; // 0 = cover, 1 = open spread, 2 = thank-you cover
function render(){
  book.classList.toggle("is-open",page===1);
  book.classList.toggle("is-thanks",page===2);
  status.textContent=["Cover · 1 / 3","Portfolio · 2 / 3","Thank You · 3 / 3"][page];
}
function go(next){page=(next+3)%3;render();}
document.getElementById("next").addEventListener("click",()=>go(page+1));
document.getElementById("prev").addEventListener("click",()=>go(page-1));
document.getElementById("openBook").addEventListener("click",()=>go(1));
document.getElementById("reopenBook").addEventListener("click",()=>go(0));
render();