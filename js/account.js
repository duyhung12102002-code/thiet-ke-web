
// ===================================
// FISHING STORE - HIỂN THỊ TÀI KHOẢN
// ===================================

function updateAccountArea() {
    const accountArea = document.getElementById("account-area");

    // Nếu trang không có khu vực tài khoản thì dừng
    if (!accountArea) return;

    // Lấy thông tin người đang đăng nhập
    const currentUser = JSON.parse(
        localStorage.getItem("fishingCurrentUser")
    );

    // Nếu đã đăng nhập
    if (currentUser) {
        accountArea.innerHTML = `
            <span class="welcome-user">
                👤 Xin chào, ${escapeAccountText(currentUser.name)}
            </span>

            <button id="logout-button" class="logout-button">
                Đăng xuất
            </button>
        `;

        document
            .getElementById("logout-button")
            .addEventListener("click", logoutUser);

    } else {
        // Nếu chưa đăng nhập
        accountArea.innerHTML = `
            <a href="login.html" class="login-link">
                👤 Đăng nhập
            </a>
        `;
    }
}

// Hiển thị tên an toàn dưới dạng văn bản
function escapeAccountText(value) {
    const span = document.createElement("span");
    span.textContent = value || "Khách hàng";
    return span.innerHTML;
}

// Đăng xuất
function logoutUser() {
    localStorage.removeItem("fishingCurrentUser");

    alert("Bạn đã đăng xuất thành công!");

    updateAccountArea();
}

// Chạy khi trang được tải
updateAccountArea();
