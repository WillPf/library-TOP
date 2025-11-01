const title = document.querySelector("#title");
const author = document.querySelector("#author");
const year = document.querySelector("#year");
const formButton = document.querySelector(".form-btn");
const books = document.querySelector(".books");
const details = document.querySelector("#detail");
const library = [];

function Book(title, author, year, id) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.id = id;
}

function addBookToLibrary(title, author, year) {
    let id = crypto.randomUUID();
    let book = new Book(title, author, year, id);
    library.push(book);
}

function clearForm() {
    details.removeAttribute("open"); 
    title.value = "";
    author.value = "";
    year.value = "";
}

function showBooks() {
    books.innerHTML = "";
    library.forEach(book => {
        let div = document.createElement("div");
        div.className = "book";
        div.id = book.id;
        let title = document.createElement("h2");
        title.className = "book-title";
        title.innerText = book.title;
        let author = document.createElement("p");
        author.className = "book-author";
        author.innerText = `by ${book.author}`;
        let year = document.createElement("p");
        year.className = "book-year";
        year.innerText = `published in ${book.year}`;
        let btn = document.createElement("button");
        btn.className = "book-btn";
        btn.innerHTML = "Remove Book";
        div.appendChild(title);
        div.appendChild(author);
        div.appendChild(year);
        div.appendChild(btn);
        books.appendChild(div);
        btn.addEventListener("click", e => {
            let index;
            library.forEach(book => {
                if (book.id === e.target.parentNode.id) index = library.indexOf(book);
            })
            library.splice(index, 1);
            showBooks();
        })
    })
}

formButton.addEventListener("click", e => {
    e.preventDefault();
    let id = crypto.randomUUID();
    let book = new Book(title.value, author.value, year.value, id);
    library.push(book);
    showBooks();
    clearForm();
});
