if (!document.getElementById("faq-chatbot")) {
    const widget = document.createElement("section");
    widget.className = "faq-chat";
    widget.id = "faq-chatbot";
    widget.setAttribute("aria-label", "Trợ lý hỏi đáp Fishing Store");
    widget.innerHTML = `
        <div class="faq-chat-panel" id="faq-chat-panel" aria-labelledby="faq-chat-title" hidden>
            <div class="faq-chat-header">
                <h2 id="faq-chat-title">Hỏi đáp nhanh</h2>
                <button class="faq-chat-close" id="faq-chat-close" type="button" aria-label="Đóng hộp hỏi đáp">×</button>
            </div>
            <p class="faq-chat-intro">Mình có thể giúp bạn tìm thông tin có sẵn trên website. Câu hỏi được xử lý tại trình duyệt, không gửi đi đâu.</p>
            <div class="faq-chat-choices" aria-label="Câu hỏi thường gặp">
                <button type="button" data-question="Shop có những nhóm sản phẩm nào?">Nhóm sản phẩm</button>
                <button type="button" data-question="Tìm và lọc sản phẩm ở đâu?">Tìm sản phẩm</button>
                <button type="button" data-question="Tôi muốn liên hệ Fishing Store">Liên hệ shop</button>
            </div>
            <div class="faq-chat-messages" id="faq-chat-messages" role="log" aria-live="polite" aria-relevant="additions"></div>
            <form class="faq-chat-form" id="faq-chat-form">
                <label class="visually-hidden" for="faq-chat-question">Nhập câu hỏi</label>
                <input id="faq-chat-question" name="question" type="text" maxlength="200" placeholder="Nhập câu hỏi..." autocomplete="off">
                <button type="submit">Gửi</button>
            </form>
            <p class="faq-chat-privacy">Không nhập thông tin cá nhân hoặc thanh toán.</p>
        </div>
        <button class="faq-chat-launcher" id="faq-chat-toggle" type="button" aria-controls="faq-chat-panel" aria-expanded="false">
            <span aria-hidden="true">💬</span> Hỏi đáp
        </button>
    `;
    document.body.append(widget);
}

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

    const siteFooter = document.querySelector(".site-footer");

    if (siteFooter) {
        function keepChatAboveFooter() {
            const footerRect = siteFooter.getBoundingClientRect();
            const footerIsVisible =
                footerRect.top < window.innerHeight && footerRect.bottom > 0;

            if (!footerIsVisible) {
                faqChat.style.removeProperty("--faq-chat-bottom");
                return;
            }

            const defaultBottom = window.matchMedia("(max-width: 600px)").matches ? 16 : 24;
            const maxBottom = Math.max(16, window.innerHeight - toggle.offsetHeight - 16);
            const footerClearance = window.innerHeight - footerRect.top + 16;
            const bottom = Math.min(Math.max(defaultBottom, footerClearance), maxBottom);

            faqChat.style.setProperty("--faq-chat-bottom", `${bottom}px`);
        }

        window.addEventListener("scroll", keepChatAboveFooter, { passive: true });
        window.addEventListener("resize", keepChatAboveFooter);
        keepChatAboveFooter();
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        answerQuestion(questionInput.value);
        questionInput.value = "";
        questionInput.focus();
    });
}
