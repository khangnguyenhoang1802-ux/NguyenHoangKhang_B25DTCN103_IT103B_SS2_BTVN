let numberOfBook = prompt ("Nhập vào số lượng sách: ");
let number = parseInt (numberOfBook);

if (numberOfBook < 0) {
    console.log("Số lượng sách phải là số dương!");
} else if (numberOfBook < 10 && numberOfBook > 0) {
    console.log("Thư viện có ít sách");
} else if (numberOfBook >= 10 && numberOfBook <= 20 ) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else {
    console.log("Thư viện có nhiều sách");
}