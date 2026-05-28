let myDocument = document;
let pageBox = myDocument.querySelector ("#pagebox");
const getHTML = (options) => {
    let { url,success, error } = options;
    const xhr = new XMLHttpRequest ();
    xhr.addEventListener ("readystatechange", () => {
        let html = xhr.responseText;
        if (xhr.readyState === 4) return;
        if (xhr.status >= 200 && xhr.status < 300) {
            success (html);
        } 
        else {
            let errorMessage = xhr.statusText || "Ocurrio un error";
            error (`Error ${xhr.status}: ${errorMessage}`);
        }
    });
    xhr.open ("GET", url);
    xhr.setRequestHeader ("Content-Type", "text/html; charset=utf-8");
    xhr.send ();
}
myDocument.addEventListener ("DOMContentLoaded", () => {
    getHTML ({
        url: "./pages/home.html",
        success: (html) => pageBox.innerHTML = html,
        error: (error) => pageBox.innerHTML = `<p>${error}</p>`
    });
});
myDocument.addEventListener ("click", (e) => {
    if (e.target.matches (".navmenu a")) {
        e.preventDefault ();
        let url = e.target.href;
        getHTML ({
            url,
            success: (html) => pageBox.innerHTML = html,
            error: (error) => pageBox.innerHTML = `<p>${error}</p>`
        });
    }
});