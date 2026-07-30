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
