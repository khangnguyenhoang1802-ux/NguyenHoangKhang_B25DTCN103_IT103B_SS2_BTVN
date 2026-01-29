let bookName = prompt ("Nhập vào tên sách: ");
let typeOfBook = prompt ("Nhập vào thể loại sách (Khoa học / Lịch sử / Văn học / Truyện): ");
let bookCondition = prompt ("Nhập vào tình trạng sách (Có sẵn / Đã được mượn): ");

let type = ["Khoa học", "Lịch sử", "Văn học", "Truyện"];
let conditions = ["Có sẵn", "Đã được mượn"];

if (!type.includes(typeOfBook)) {
    console.log("Không có thể loại sách đó!");
} else if (!conditions.includes((bookCondition))) {
    console.log("Tình trạng sách không hợp lệ");
} else {
    if ((typeOfBook === "Khoa học" || typeOfBook === "Lịch sử" )) {
        if (bookCondition === "Có sẵn") {
            console.log("Sách này có sẵn trong thư viện");
        } else {
            console.log("Sách đã được mượn");
        }
    }
} 
if (typeOfBook === "Văn học" || typeOfBook === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
}