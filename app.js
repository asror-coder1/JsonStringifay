let elForm = document.querySelector("form");
let elName = document.querySelector(".name");
let elAge = document.querySelector(".age");
let elCity = document.querySelector(".city");
let list = document.querySelector(".users");

// Bo'sh quti userlarni saqlash uchun

let users = JSON.parse(localStorage.getItem("users-data")) || [];

elForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!elName.value && !elAge.value && !elCity.value) return;

  // yangi object inputdan olingan malumotlarni yig'ish uchun

  let user = {
    id: new Date().getMilliseconds(),
    name: elName.value,
    age: elAge.value,
    city: elCity.value,
  };

  users.push(user);
  localStorage.setItem("users-data", JSON.stringify(users));
  renderUsers(users, list);

  elForm.reset();
});

function renderUsers(arr, parent) {
  parent.innerHTML = "";

  arr.forEach((el, index) => {
    let li = document.createElement("li");
    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("bi", "bi-trash");
    li.innerHTML = `${el.name} - ${el.age} yosh - ${el.city}`;
    li.classList.add("user");

    li.appendChild(deleteIcon);
    parent.appendChild(li);

    deleteIcon.addEventListener("click", () => {
      let newArr = arr.filter((user) => {
        return user.id !== el.id;
      });
      localStorage.setItem("users-data", JSON.stringify(newArr));
      renderUsers(newArr, list);
    });
  });
}

renderUsers(users, list);


// localStoragedan ma’lumotni ol.

// Forma yuborilganda input qiymatlarini o‘qib, yangi foydalanuvchi obyektini yarat.

// Uni massivga qo‘shib, localStoragega saqla.

// renderUsers() bilan ro‘yxatni ekranga chiqaz.

// “Trash” bosilganda foydalanuvchini o‘chir va ro‘yxatni yangila.
