let bookName = prompt("Nhập vào tên sách:");
let borrowerName = prompt("Nhập vào tên người mượn:");
let bookCondition = prompt("Nhập tình trạng sách (có sẵn / đã mượn / không có sẵn):");
let daysBorrowed = Number(prompt("Nhập vào số ngày mượn:"));
let hasCard = prompt("Bạn có thẻ thư viện không? (có / không):");

bookName = (bookName || "").trim();
borrowerName = (borrowerName || "").trim();
bookCondition = (bookCondition || "").trim().toLowerCase();
hasCard = (hasCard || "").trim().toLowerCase();

if (!bookName || !borrowerName) {
    console.log("Thông tin không hợp lệ");
}
else if (!Number.isInteger(daysBorrowed) || daysBorrowed < 0) {
    console.log("Số ngày mượn không hợp lệ");
}
else if (bookCondition !== "có sẵn" && bookCondition !== "đã mượn" && bookCondition !== "không có sẵn") {
    console.log("Thông tin không hợp lệ");
}
else if (hasCard !== "có" && hasCard !== "không") {
    console.log("Thông tin không hợp lệ");
}
else {
    if (bookCondition === "có sẵn") {
        if (hasCard === "có") {
            console.log("Chúc mừng, bạn có thể mượn sách này");
        } else {
            console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
        }
    }
    else if (bookCondition === "đã mượn") {
        if (daysBorrowed < 30) {
            if (hasCard === "có") {
                console.log("Sách đang được mượn, vui lòng đợi khi trả lại");
            } else {
                console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
            }
        } else {
            console.log("Sách đang được mượn quá lâu, vui lòng quay lại sau");
        }
    }
    else {
        console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
    }
}
