if(window.opener === null){
    document.querySelector("#close").textContent = "Ctrl + W";
}
else{
    document.querySelector("#close").textContent = "Close Tab";
}
let closeLink = document.querySelector("#close");
closeLink.onclick = () => {
    if(window.opener === null){
        alert("Kindly use Ctrl + W to close the tab.");
    }
    else{
        window.close();
    }
}
let file = document.querySelector("#file");
let edit = document.querySelector("#edit");
let view = document.querySelector("#view");
let save = document.querySelector("#save");
let profile = document.querySelector("#profile");
let setting = document.querySelector("#setting");
let brain = document.querySelector("#brain");
//clock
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
//file
file.onclick = () => {
    toggleDropdown(file,".fileContent");
}
edit.onclick = () => {
    toggleDropdown(edit,".editContent");
}
view.onclick = () => {
    toggleDropdown(view,".viewContent");
}
save.onclick = () => {

}
profile.onclick = () => {
    toggleDropdown(profile,".profileContent");
}
setting.onclick = () => {
    toggleDropdown(setting,".settingContent");
}
brain.onclick = () => {

}
function toggleDropdown(icon,content) {
let dropdown = icon.parentElement.querySelector(content);
    if(dropdown.style.display === "none" || dropdown.style.display === ""){
        dropdown.style.display = "block";
    }
    else{
        dropdown.style.display = "none";
    }

}        