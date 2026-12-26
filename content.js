const cromebookmarkURL = chrome.runtime.getURL("assets/bookmark.png");
const Problem_Key = "Problem_Key";



const observer = new MutationObserver(() => {
    addBookmarkButton();
})

observer.observe(document.body, { childList: true, subtree: true });

addBookmarkButton();

function onProblemPage(){
    return window.location.pathname.startsWith("/problems/");
}

function addBookmarkButton(){

    if(!onProblemPage() || document.getElementById("add bookmark button")) return;

    const bookmarkbutton=document.createElement('img');
    bookmarkbutton.id = "add bookmark button";
    bookmarkbutton.src = cromebookmarkURL;
    bookmarkbutton.style.height = "30px";
    bookmarkbutton.style.width = "30px";


    const QuesName =    document.getElementsByClassName("font-rubik")[0];

    QuesName.parentElement.insertAdjacentElement("afterend", bookmarkbutton );

    bookmarkbutton.addEventListener("click", AddNewBookmarkHandler);
}

async function AddNewBookmarkHandler(){

    const currentBookMark = await getCurrentBookmark();
    const ProblemURL = window.location.href;
    const uniqueID =  extractUniqueId(ProblemURL);
    const QuesName =    document.getElementsByClassName("font-rubik")[0].innerText;
    
    if (currentBookMark.some((bookmark) => bookmark.id === uniqueID))return;
    
    const BookmarkObj ={
        id: uniqueID,
        name: QuesName,
        url: ProblemURL
    }

    const updatedBookmark = [ ...currentBookMark, BookmarkObj];
    
    chrome.storage.sync.set({Problem_Key: updatedBookmark}, () => {
        console.log("Updated correctly to ", updatedBookmark);
    })

}

function extractUniqueId(url) {
    const start = url.indexOf("problems/");

    if (start === -1) return null;

    const idStart = start + "problems/".length;
    const end = url.indexOf("?", idStart);

    return end === -1
        ? url.substring(idStart)
        : url.substring(idStart, end);
}

function getCurrentBookmark(){

    return new Promise((resolve,reject) =>{
         chrome.storage.sync.get([Problem_Key],(results) => {
            resolve(results [Problem_Key] || [] );
         });
    })

    
}