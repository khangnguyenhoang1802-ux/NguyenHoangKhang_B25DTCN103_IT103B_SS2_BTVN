let bookName = prompt ("Nhập vào tên sách: ");
let authorName = prompt ("Nhập vào tên tác giả: ");
let yearOfPublication = prompt ("Nhập vào năm xuất bản: ");

let year = new Date().getFullYear();

if (yearOfPublication == year) {
    console.log("Đây là sách mới!");
} else if (yearOfPublication >= year - 5) {
    console.log("Sách khá mới");
} else {
    console.log("Sách đã cũ");
}
