
let users = JSON.parse(localStorage.getItem("fishingUsers")) || [];


// Băm mật khẩu để không lưu chữ thường. Đây vẫn chỉ là bản demo:
// đăng nhập thật phải được xử lý ở máy chủ.
async function hashPassword(email, password) {
    const data = new TextEncoder().encode(email + ":" + password);
    const buffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, "0")).join("");
}

// Chuyển các tài khoản cũ (mật khẩu chữ thường) sang dạng băm
const usersReady = (async () => {
    for (const user of users) {
        if (user.password !== undefined) {
            user.passwordHash = await hashPassword(user.email, user.password);
            delete user.password;
        }
    }
    saveUsers();
})();

function saveUsers() {
    localStorage.setItem("fishingUsers", JSON.stringify(users));
}


const authCard = document.querySelector(".auth-card");


function showLogin() {
    authCard.innerHTML = `
        <div class="auth-title">
            <h1>Chào mừng trở lại!</h1>
            <p>Đăng nhập vào tài khoản Fishing Store</p>
        </div>

        <form id="login-form">

            <div class="auth-input">
                <label for="login-email">Email</label>
                <input
                    type="email"
                    id="login-email"
                    placeholder="Nhập email của bạn"
                    required
                >
            </div>

            <div class="auth-input">
                <label for="login-password">Mật khẩu</label>
                <input
                    type="password"
                    id="login-password"
                    placeholder="Nhập mật khẩu"
                    required
                >
            </div>

            <p id="login-message"></p>

            <button type="submit" class="auth-button">
                ĐĂNG NHẬP
            </button>

        </form>

        <div class="auth-footer">
            <p>
                Chưa có tài khoản?
                <a href="#" id="show-register">Đăng ký ngay</a>
            </p>
        </div>
    `;

    document
        .getElementById("login-form")
        .addEventListener("submit", login);

    document
        .getElementById("show-register")
        .addEventListener("click", function(event) {
            event.preventDefault();
            showRegister();
        });
}


function showRegister() {
    authCard.innerHTML = `
        <div class="auth-title">
            <h1>Tạo tài khoản</h1>
            <p>Tham gia cùng Fishing Store</p>
        </div>

        <form id="register-form">

            <div class="auth-input">
                <label for="register-name">Họ và tên</label>
                <input
                    type="text"
                    id="register-name"
                    placeholder="Nhập họ và tên"
                    required
                >
            </div>

            <div class="auth-input">
                <label for="register-email">Email</label>
                <input
                    type="email"
                    id="register-email"
                    placeholder="Nhập email"
                    required
                >
            </div>

            <div class="auth-input">
                <label for="register-password">Mật khẩu</label>
                <input
                    type="password"
                    id="register-password"
                    placeholder="Tối thiểu 6 ký tự"
                    minlength="6"
                    required
                >
            </div>

            <div class="auth-input">
                <label for="confirm-password">Xác nhận mật khẩu</label>
                <input
                    type="password"
                    id="confirm-password"
                    placeholder="Nhập lại mật khẩu"
                    required
                >
            </div>

            <p id="register-message"></p>

            <button type="submit" class="auth-button">
                ĐĂNG KÝ
            </button>

        </form>

        <div class="auth-footer">
            <p>
                Đã có tài khoản?
                <a href="#" id="show-login">Đăng nhập</a>
            </p>
        </div>
    `;

    document
        .getElementById("register-form")
        .addEventListener("submit", register);

    document
        .getElementById("show-login")
        .addEventListener("click", function(event) {
            event.preventDefault();
            showLogin();
        });
}

// Xử lý đăng ký
async function register(event) {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    const message = document.getElementById("register-message");

    if (password.length < 6) {
        message.textContent = "Mật khẩu phải có ít nhất 6 ký tự!";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Mật khẩu xác nhận không khớp!";
        message.style.color = "red";
        return;
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        message.textContent = "Email này đã được đăng ký!";
        message.style.color = "red";
        return;
    }

    const newUser = {
        name: name,
        email: email,
        passwordHash: await hashPassword(email, password)
    };

    users.push(newUser);
    saveUsers();

    alert("Đăng ký thành công! Bạn hãy đăng nhập.");

    showLogin();
}


async function login(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const message = document.getElementById("login-message");

    await usersReady;
    const passwordHash = await hashPassword(email, password);

    const user = users.find(function(item) {
        return item.email === email && item.passwordHash === passwordHash;
    });

    if (!user) {
        message.textContent = "Email hoặc mật khẩu không chính xác!";
        message.style.color = "red";
        return;
    }


    const currentUser = {
        name: user.name,
        email: user.email
    };

    localStorage.setItem("fishingCurrentUser", JSON.stringify(currentUser));

    alert("Đăng nhập thành công! Xin chào " + user.name);


    window.location.href = "index.html";
}


showLogin();