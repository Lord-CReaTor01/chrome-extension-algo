const cromebookmarkURL = chrome.runtime.getURL("assets/bookmark.png")


window.addEventListener("load", addBookmarkButton);

function addBookmarkButton(){
    const bookmarkbutton=document.createElement('img');
    bookmarkbutton.id = "add bookmark button";
    bookmarkbutton.src = cromebookmarkURL;
    bookmarkbutton.style.height = "30px";
    bookmarkbutton.style.width = "30px";


    const QuesName =    document.getElementsByClassName("font-rubik")[0];

    QuesName.parentElement.insertAdjacentElement("afterend", bookmarkbutton );
}