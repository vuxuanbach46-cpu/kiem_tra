// let staffs = [
//   {
//     id: 1,
//     name: "Nguyễn Văn An",
//     date: "1990-02-12",
//     email: "an.nguyen@company.vn",
//     address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
//   },
// ];

// localStorage.setItem("staffs", JSON.stringify(staffs));

let staffs = JSON.parse(localStorage.getItem("staffs")) || [];
// Thêm mới
let nutThem = document.getElementById("btnSubmit");
nutThem.addEventListener("click", add);
function add() {
  let domName = document.getElementById("inputName");
  let domDate = document.getElementById("inputDob");
  let domEmail = document.getElementById("inputEmail");
  let domAddress = document.getElementById("inputAddress");

  let valueName = domName.value;
  if (valueName.trim() === "") {
    alert("Tên không được để trống");
    return;
  }

  let valueDate = domDate.value;
  if (valueDate === "") {
    alert("Ngày sinh không được để trống");
    return;
  }

  let valueEmail = domEmail.value;
  // let trung = staffs.some((element) => element.email === valueEmail);
  if (valueEmail === "") {
    alert("Email không được để trống");
    return;
  } else if (!valueEmail.includes("@") && !valueEmail.includes(".")) {
    alert("Email chưa đúng định dạng");
    return;
  } 
  // else if (trung) {
  //   alert("Email đã tồn tại");
  //   return;
  // }

  let valueAddress = domAddress.value;

  if (editID === null) {
    let newStaff = {
      id: staffs.length + 1,
      name: valueName,
      date: valueDate,
      email: valueEmail,
      address: valueAddress,
    };

    staffs.push(newStaff);

    alert("Thêm nhân viên mới thành công");
  } else {
    let thongTinStaff = staffs.find((element) => element.id === editID);
    thongTinStaff.name = valueName;
    thongTinStaff.date = valueDate;
    thongTinStaff.email = valueEmail;
    thongTinStaff.address = valueAddress;

    document.getElementById("formTitle").innerHTML = "Thêm mới nhân viên";
    document.getElementById("btnSubmit").innerHTML = "Thêm nhân viên";
    editID === null;

    alert("Cập nhật nhân viên thành công");
  }
  localStorage.setItem("staffs", JSON.stringify(staffs));
  domName.value = "";
  domDate.value = "";
  domEmail.value = "";
  domAddress.value = "";
  render();
}

// Hiển thị
let domRender = document.getElementById("tableBody");
function render(data = staffs) {
  domRender.innerHTML = "";

  if (staffs.length === 0) {
    let rong = document.getElementById("emptyState");
    rong.style.display = "inline-block";
  } else {
    let rong = document.getElementById("emptyState");
    rong.style.display = "none";
    data.forEach((element, index) => {
      let tr = document.createElement("tr");
      tr.innerHTML = `
    <td>${element.id}</td>
    <td class="td-name">${element.name}</td>
    <td>${formatDate(element.date)}</td>
    <td class="td-email">${element.email}</td>
    <td>${element.address}</td>
    <td>
      <div class="td-actions">
        <button class="btn btn-sm btn-edit" onclick = "update(${element.id})" >✏ Sửa</button>
         <button class="btn btn-sm btn-delete" onclick = "deleteStaff(${index})">✕ Xóa</button>
      </div>
    </td>`;

      domRender.appendChild(tr);
      localStorage.setItem("staffs", JSON.stringify(staffs));
    });
  }
}
render();

// format date ;
function formatDate(date) {
  let tach = date.split("-");
  return tach[2] + "/" + tach[1] + "/" + tach[0];
}

// Sửa
let editID = null;
function update(id) {
  editID = id;
  let thongTinStaff = staffs.find((element) => element.id === id);
  document.getElementById("inputName").value = thongTinStaff.name;
  document.getElementById("inputDob").value = thongTinStaff.date;
  document.getElementById("inputEmail").value = thongTinStaff.email;
  document.getElementById("inputAddress").value = thongTinStaff.address;

  document.getElementById("formTitle").innerHTML = "Cập nhật nhân viên";
  document.getElementById("btnSubmit").innerHTML = "Lưu thay đổi";
}

// Xóa
function deleteStaff(index) {
  let xacNhan = confirm(
    `Bạn có muốn xóa nhân viên tên ${staffs[index].name} không`,
  );
  if (xacNhan) {
    staffs.splice(index, 1);
    render();
    localStorage.setItem("staffs", JSON.stringify(staffs));
    alert("Xóa nhân viên thành công!");
  } else {
    alert("Đã hủy thao tác xóa");
  }
}

// Tìm kiếm
function search() {
  let key = document.getElementById("searchInput").value.toLowerCase();

  let thongTinStaff = staffs.filter((element) => {
    return (
      element.name.toLowerCase().includes(key) ||
      element.email.toLowerCase().includes(key)
    );
  });

  if (thongTinStaff.length === 0) {
    alert("Không tìm thấy nhân viên phù hợp");
  }
  render(thongTinStaff);
  key.innerHTML = "";
}

// Sắp xếp
function sapXep() {
  let sapXepDom = document.getElementById("sortSelect");
  let keySapXep = sapXepDom.value;

  if (keySapXep === "name_asc") {
    let nameAZ = staffs.sort((a, b) => a.name.localeCompare(b.name));
    render(nameAZ);
  }

  if (keySapXep === "name_desc") {
    let nameZA = staffs.sort((a, b) => b.name.localeCompare(a.name));
    render(nameZA);
  }

  if (keySapXep === "dob_asc") {
    let birthOld = staffs.sort((a, b) => new Date(a.data) - new Date(b.data));
    render(birthOld);
  }

  if (keySapXep === "dob_desc") {
    let birthNew = staffs.sort((a, b) => new Date(b.data) - new Date(a.data));
    render(birthNew);
  }

}
