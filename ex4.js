let bookName = prompt ("Nhập vào tên sách: ");
let borrowerName = prompt ("Nhập vào tên người mượn: ");
let rate = prompt ("Nhập vào mức độ yêu thích (1-5): ");

let number = Number (rate);

if (isNaN(number)) {
    console.log("Chỉ được nhập số");
    
} else if (rate <= 0 || rate > 5) {
    console.log("Chỉ được nhập từ 1 đến 5!");
} else if (rate == 5 || rate == 4) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (rate == 3) {
    console.log("Sách này khá ổn, có thể mượn");
} else {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}