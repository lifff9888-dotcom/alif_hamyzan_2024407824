
function toggleFolder(button) {

    var selectedFolder = button.parentElement;
    var allFolders = document.getElementsByClassName("folder-card");

    var alreadyOpen = selectedFolder.classList.contains("open");

    /* CLOSE ALL FOLDERS */

    for (var i = 0; i < allFolders.length; i++) {
        allFolders[i].classList.remove("open");
    }

    /* OPEN SELECTED FOLDER */

    if (alreadyOpen == false) {
        selectedFolder.classList.add("open");
    }

}
