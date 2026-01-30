let bookName = prompt("Nhập tên sách");
console.log("Tên sách", bookName);
let bookAuthor = prompt("Nhập tên tác giả:");
console.log("Tên tác giả", bookAuthor);
let year = prompt("Nhập năm xuất bản");
if (year === "2026") {
    console.log("Sách mới");
} else if (year === "2025") {
    console.log("Sách khá mới");
} else if (year === "2024") {
    console.log("Sách khá mới");
} else if (year === "2023") {
    console.log("Sách khá mới");
} else if (year === "2022") {
    console.log("Sách khá mới");
} else if (year === "2021") {
    console.log("Sách khá mới");
} else {
    console.log("Sách đã cũ");
}