let bookName = prompt("Nhập tên sách");
console.log("Tên sách", bookName);
let bookGenre = prompt("Nhập thể loại sách");
console.log("Thể loại sách", bookGenre);
switch (bookGenre) {
    case "Khoa học":
        console.log("Sách này có trong thư viện");
        break;
    case "Lịch sử":
        console.log("Sách đã được mượn");
        break;
    case "Văn học":
        console.log("Sách này có thể đọc giải trí");
        break;
    case "Truyện":
        console.log("Sách này có thể đọc giải trí");
        break;

    default:
        console.log("Hiện sách không có sẵn");
        break;
}