const userSession = JSON.parse(localStorage.getItem("user_session"));

const userNameElement = document.getElementById("user-name");
const userMenu = document.getElementById("user-menu");

if (userSession) {
  const email = userSession.user.email;

  const username = email.split("@")[0];

  userNameElement.textContent = username;

  userMenu.innerHTML = `
        <li>
            <a class="dropdown-item logout-btn" href="#">
                Đăng xuất
            </a>
        </li>
    `;

  document.querySelector(".logout-btn").addEventListener("click", logout);
}

function logout() {
  localStorage.removeItem("user_session");

  alert("Đăng xuất thành công");

  window.location.reload();
}
