const faqChat = document.getElementById("faq-chatbot");

if (faqChat) {
    const toggle = document.getElementById("faq-chat-toggle");
    const panel = document.getElementById("faq-chat-panel");
    const closeButton = document.getElementById("faq-chat-close");
    const form = document.getElementById("faq-chat-form");
    const questionInput = document.getElementById("faq-chat-question");
    const messages = document.getElementById("faq-chat-messages");

    function normalizeQuestion(question) {
        return question
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d");
    }

    function getAnswer(question) {
        const normalized = normalizeQuestion(question);

        if (/danh muc|nhom san pham|co nhung loai|can cau|may cau|moi cau|phu kien/.test(normalized)) {
            return {
                text: "Fishing Store có 4 nhóm sản phẩm: cần câu, máy câu, mồi câu và phụ kiện.",
                link: "categories.html",
                linkText: "Xem danh mục"
            };
        }

        if (/san pham|tim|loc|sap xep|gia|xem hang|mua/.test(normalized)) {
            return {
                text: "Bạn có thể xem danh sách sản phẩm, tìm theo tên, lọc theo danh mục và sắp xếp giá tại trang sản phẩm.",
                link: "products.html",
                linkText: "Mở trang sản phẩm"
            };
        }

        if (/lien he|tu van|ho tro|contact|email|dien thoai/.test(normalized)) {
            return {
                text: "Bạn có thể gửi câu hỏi hoặc góp ý tại trang liên hệ.",
                link: "contact.html",
                linkText: "Mở trang liên hệ"
            };
        }

        return {
            text: "Mình chưa có thông tin chính xác để trả lời. Vui lòng liên hệ shop để được hỗ trợ.",
            link: "contact.html",
            linkText: "Liên hệ Fishing Store"
        };
    }

    function appendMessage(className, text, link, linkText) {
        const message = document.createElement("div");
        message.className = className;
        message.textContent = text;

        if (link) {
            const anchor = document.createElement("a");
            anchor.href = link;
            anchor.textContent = linkText;
            message.append(document.createElement("br"), anchor);
        }

        messages.append(message);
    }

    function answerQuestion(question) {
        const trimmedQuestion = question.trim();

        if (!trimmedQuestion) {
            return;
        }

        appendMessage("faq-chat-message-question", trimmedQuestion);
        const answer = getAnswer(trimmedQuestion);
        appendMessage("faq-chat-message-answer", answer.text, answer.link, answer.linkText);
        messages.scrollTop = messages.scrollHeight;
    }

    function setOpen(isOpen) {
        panel.hidden = !isOpen;
        toggle.setAttribute("aria-expanded", String(isOpen));

        if (isOpen) {
            questionInput.focus();
        } else {
            toggle.focus();
        }
    }

    toggle.addEventListener("click", function() {
        setOpen(panel.hidden);
    });

    closeButton.addEventListener("click", function() {
        setOpen(false);
    });

    faqChat.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && !panel.hidden) {
            setOpen(false);
        }
    });

    faqChat.querySelectorAll("[data-question]").forEach(function(button) {
        button.addEventListener("click", function() {
            answerQuestion(button.dataset.question);
        });
    });

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        answerQuestion(questionInput.value);
        questionInput.value = "";
        questionInput.focus();
    });
}
