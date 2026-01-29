let bookName = prompt("Nhập vào tên sách:");
let bookCondition = prompt("Nhập vào tình trạng sách (Có sẵn / Đã mượn):");
let yearOfPublication = Number(prompt("Nhập vào năm xuất bản:"));

let currentYear = new Date().getFullYear();
bookCondition = bookCondition.trim().toLowerCase();

if (!Number.isInteger(yearOfPublication) || yearOfPublication <= 0 || yearOfPublication > currentYear) {
    console.log("Năm xuất bản không hợp lệ");
}
else if (bookCondition !== "có sẵn" && bookCondition !== "đã mượn") {
    console.log("Trạng thái không hợp lệ");
}
else {
    let age = currentYear - yearOfPublication;

    if (bookCondition === "có sẵn" && age <= 5) {
        console.log("Sách này mới và có sẵn để mượn");
    } 
    else if (bookCondition === "đã mượn" && age <= 10) {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    } 
    else if (bookCondition === "đã mượn" && age > 10) {
        console.log("Sách này đã mượn và khá cũ");
    } 
    else if (bookCondition === "có sẵn" && age > 5) {
        console.log("Sách này có sẵn nhưng đã lâu năm");
    }
}
