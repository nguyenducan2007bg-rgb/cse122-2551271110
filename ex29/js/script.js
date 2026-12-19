const students = [
  ["2251172001", "Nguyễn Văn An", "64KTPM1", 8.6, "Đạt"],
  ["2251172002", "Trần Thị Bình", "64KTPM1", 7.9, "Đạt"],
  ["2251172003", "Lê Hoàng Cường", "64KTPM2", 6.5, "Đạt"],
  ["2251172004", "Phạm Minh Dũng", "64KTPM2", 4.2, "Thi lại"],
  ["2251172005", "Hoàng Thu Hà", "64CNTT1", 9.1, "Đạt"],
  ["2251172006", "Nguyễn Hải", "64CNTT1", 8.0, "Đạt"],
  ["2251172007", "Trần Khánh", "64KTPM2", 7.5, "Đạt"],
  ["2251172008", "Lê Minh", "64KTPM1", 6.0, "Đạt"],
  ["2251172009", "Phạm Ngọc", "64CNTT1", 4.5, "Thi lại"],
  ["2251172010", "Hoàng Phúc", "64KTPM2", 8.5, "Đạt"],
  ["2251172011", "Vũ Quỳnh", "64KTPM1", 7.0, "Đạt"],
  ["2251172012", "Đỗ Sơn", "64CNTT1", 5.0, "Thi lại"],
  ["2251172013", "Bùi Thu", "64KTPM2", 9.0, "Đạt"],
  ["2251172014", "Đặng Uyên", "64KTPM1", 6.5, "Đạt"],
  ["2251172015", "Mai Việt", "64CNTT1", 8.0, "Đạt"]
];

const pageSize = 5;
const pageCount = Math.ceil(students.length / pageSize);
const tableBody = document.querySelector("#student-table-body");
const pagination = document.querySelector("#pagination-controls");
const pageInfo = document.querySelector("#page-status");
let currentPage = 1;

function renderPage(page) {
  currentPage = page;
  const firstIndex = (page - 1) * pageSize;
  const visibleStudents = students.slice(firstIndex, firstIndex + pageSize);

  tableBody.replaceChildren(
    ...visibleStudents.map(([id, name, className, score, status], index) => {
      const row = document.createElement("tr");
      const number = document.createElement("td");
      number.textContent = String(firstIndex + index + 1);
      row.append(number);

      [id, name, className, score.toFixed(1)].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });

      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge rounded-pill ${status === "Đạt" ? "badge-pass" : "badge-fail"}`;
      badge.textContent = status;
      statusCell.append(badge);
      row.append(statusCell);
      return row;
    })
  );

  pagination.replaceChildren();
  addPageButton("Trước", Math.max(1, currentPage - 1), currentPage === 1, "Trang trước");
  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    addPageButton(
      String(pageNumber),
      pageNumber,
      false,
      `Trang ${pageNumber}`,
      pageNumber === currentPage
    );
  }
  addPageButton("Sau", Math.min(pageCount, currentPage + 1), currentPage === pageCount, "Trang tiếp");
  pageInfo.textContent = `Trang ${currentPage} / ${pageCount}`;
}

function addPageButton(label, page, disabled, accessibleName, active = false) {
  const item = document.createElement("li");
  item.className = `page-item${active ? " active" : ""}${disabled ? " disabled" : ""}`;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "page-link";
  button.textContent = label;
  button.setAttribute("aria-label", accessibleName);
  button.disabled = disabled;
  if (active) button.setAttribute("aria-current", "page");
  button.addEventListener("click", () => renderPage(page));
  item.append(button);
  pagination.append(item);
}

renderPage(1);