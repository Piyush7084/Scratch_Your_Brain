let file = document.querySelector("#file");
let edit = document.querySelector("#edit");
let view = document.querySelector("#view");
let save = document.querySelector("#save");
let profile = document.querySelector("#profile");
let setting = document.querySelector("#setting");
let brain = document.querySelector("#brain");
function updateClock (){
let clock = new Date();
let timeString = clock.toLocaleTimeString('en-US',{
    hour: '2-digit',
    minute: '2-digit',
});
    document.querySelector("#time").textContent = timeString;
}
updateClock();
setInterval(updateClock,1000);


file.onclick = () => {
    alert("Button File");
}
edit.onclick = () => {
    alert("Button edit");
}
view.onclick = () => {
    
}
save.onclick = () => {
  const saveBtn = document.getElementById("save");

saveBtn.addEventListener("click", () => {

    const note = document.getElementById("inputArea").value;

    const blob = new Blob([note], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "MyNote.txt";

    link.click();

    URL.revokeObjectURL(link.href);
});
}
profile.onclick = () => {
    alert("Button profile");
}
setting.onclick = () => {
    alert("Button setting");
}
brain.onclick = () => {
    alert("Warning: High voltage! Brain currently running at 1% capacity.");
}
document.getElementById('fileInput').addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function(e) {
    document.getElementById('inputArea').value = e.target.result;
  };

  reader.readAsText(file);
});