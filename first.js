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
    alert("Button view");
}
save.onclick = () => {
    alert("Button save");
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