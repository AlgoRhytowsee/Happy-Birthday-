const pageIds = ["welcome","letters","film","gallery","last"];
const music = document.getElementById("music");
const soundBtn = document.getElementById("soundBtn");
const soundText = document.getElementById("soundText");

function navigate(id){
  pageIds.forEach(p => document.getElementById(p).classList.toggle("show", p === id));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-go]").forEach(el => {
  el.addEventListener("click", () => navigate(el.dataset.go));
});
async function startMusic(){
  try{
    await music.play();
    soundBtn.classList.add("on");
    soundText.textContent = "SOUND ON";
  }catch(e){
    soundText.textContent = "TAP TO PLAY";
  }
}
document.getElementById("enter").addEventListener("click", async () => {
  navigate("letters");
  await startMusic();
});
soundBtn.addEventListener("click", async () => {
  if(music.paused){ await startMusic(); }
  else{ music.pause(); soundBtn.classList.remove("on"); soundText.textContent = "SOUND OFF"; }
});
music.addEventListener("pause", () => { soundBtn.classList.remove("on"); soundText.textContent = "SOUND OFF"; });
music.addEventListener("play", () => { soundBtn.classList.add("on"); soundText.textContent = "SOUND ON"; });


// Open gallery photographs in a full-screen preview
const imageViewer = document.getElementById("imageViewer");
const imageViewerImage = document.getElementById("imageViewerImage");
const imageViewerClose = document.getElementById("imageViewerClose");

document.querySelectorAll(".album .shot img").forEach(img => {
  img.addEventListener("click", () => {
    imageViewerImage.src = img.src;
    imageViewerImage.alt = img.alt || "Memory photograph";
    imageViewer.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

function closeImageViewer(){
  imageViewer.classList.remove("open");
  imageViewerImage.src = "";
  document.body.style.overflow = "";
}
imageViewerClose.addEventListener("click", closeImageViewer);
imageViewer.addEventListener("click", event => {
  if(event.target === imageViewer) closeImageViewer();
});
document.addEventListener("keydown", event => {
  if(event.key === "Escape" && imageViewer.classList.contains("open")) closeImageViewer();
});
