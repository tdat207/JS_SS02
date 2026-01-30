let bookName = prompt("Nhập tên sánh");
let borrowerName = prompt("Nhập tên người mượn");
let favorite = prompt("Nhập mức độ yêu thích (giá trị từ 1->5)");
if (favorite > 4 && favorite <= 5) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (favorite === 3) {
    console.log("Sách này khá ổn, có thể mượn");
} else if (favorite < 2 && favorite >= 1) {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
} else {
    console.log("Thông số không hợp lệ");
}