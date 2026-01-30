let name = prompt("Tên tài liệu:");
let status = prompt("Trạng thái (dùng/ngừng)").toUpperCase().trim();
let year = parseInt(prompt("Năm cập nhật:"));

let age = new Date().getFullYear() - year;

if (status === "DÙNG") {
    if (age <= 2 && age >= 0) {
        console.log("Tài liệu còn mới và đang dùng tốt");
    } else if (age > 2) {
        console.log("Tài liệu vẫn dùng nhưng hơi cũ");
    } else {
        console.log("Năm không hợp lệ");
    }
} else if (status === "NGỪNG") {
    if (age <= 5 && age >= 0) {
        console.log("Tài liệu ngừng dùng nhưng còn tham khảo được");
    } else if (age > 5) {
        console.log("Tài liệu đã quá cũ");
    } else {
        console.log("Năm không hợp lệ");
    }
} else {
    console.log("Trạng thái không hợp lệ");
}
