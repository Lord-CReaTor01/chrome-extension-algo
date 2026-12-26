const Problem_Key = "Problem_Key";
const AsseetsURL ={
    "play": chrome.runtime.getURL("assets/play.png"),
    delete: chrome.runtime.getURL("assets/delete.png"),

};

const bookmarkSection = document.getElementById("bookmark");

document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.sync.get([Problem_Key], (data) => {
        const currentBookmarks = data[Problem_Key] || [];
        viewBookmarks(currentBookmarks);
    });
}); 
function viewBookmarks(bookmarks) {

    bookmarkSection.innerHTML = "";
    if(bookmarks.length === 0){
        bookmarkSection.innerHTML = "<p>No bookmarks added yet.</p>";
        return;
    }
    bookmarks.forEach(bookmark => addNewBookmark(bookmark)); 
    
}

function addNewBookmark(bookmark) {
    const newBookmark = document.createElement("div");
    const bookmarkTitle = document.createElement("div");
    const bookmarkControls = document.createElement("div");

    
    bookmarkTitle.textContent = bookmark.name;
    bookmarkTitle.classList.add("bookmark-title");



    setControlAttributes(AsseetsURL["play"], onPlay, bookmarkControls);
    setControlAttributes(AsseetsURL["delete"], onDelete, bookmarkControls);

    bookmarkControls.classList.add("bookmark-controls");
    newBookmark.classList.add("bookmark");
    newBookmark.appendChild(bookmarkTitle);
    newBookmark.appendChild(bookmarkControls);

    newBookmark.setAttribute("url", bookmark.url);
    newBookmark.setAttribute("bookmarkId", bookmark.id);

    bookmarkSection.appendChild(newBookmark);
    
}

function setControlAttributes(src,handler, parentdiv){
    const controlElement = document.createElement("img");
    controlElement.src = src;
    controlElement.addEventListener("click", handler);
    parentdiv.appendChild(controlElement);
}

function onPlay(event) {
    const ProblemURL = event.target.parentNode.parentNode.getAttribute("url");
    window.open(ProblemURL, "_blank");
}

function onDelete(event) {

    bookmarkItem = event.target.parentNode.parentNode;
    const IdtoREMOVE = bookmarkItem.getAttribute("bookmarkId");
    bookmarkItem.remove();
    deleteItemFromStorage(IdtoREMOVE);
}

function deleteItemFromStorage(IdtoREMOVE) {
    chrome.storage.sync.get([Problem_Key], (data) => {
        const currentBookmarks = data[Problem_Key] || [];
        const updatedBookmarks = currentBookmarks.filter(bookmark => bookmark.id !== IdtoREMOVE);
        chrome.storage.sync.set({ [Problem_Key]: updatedBookmarks }, () => {
            console.log("Bookmark removed successfully.");
        });
        
    })
}