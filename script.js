const dashboardButton = document.querySelector("#dashboard-button");
const ticketsButton = document.querySelector("#tickets-button");
const addReportButton = document.querySelector("#add-report-button");
const reportTemplate = document.querySelector("#report-template");
const ticketsView = document.querySelector("#tickets-view");
const emptyTickets = document.querySelector("#empty-tickets");
const ticketList = document.querySelector("#ticket-list");
const openTicketCount = document.querySelector("#open-ticket-count");
const reportTitle = document.querySelector("#report-title");
const problemLevel = document.querySelector("#problem-level");
const addRecipientButton = document.querySelector("#add-recipient-button");
const extraRecipients = document.querySelector("#extra-recipients");
const reportNotes = document.querySelector("#report-notes");
const submitReportButton = document.querySelector("#submit-report-button");

const tickets = [];

dashboardButton.addEventListener("click", () => {
    ticketsView.hidden = true;
    reportTemplate.hidden = true;
});

ticketsButton.addEventListener("click", () => {
    reportTemplate.hidden = true;
    ticketsView.hidden = false;
    renderTickets();
});

addReportButton.addEventListener("click", () => {
    ticketsView.hidden = true;
    reportTemplate.hidden = false;
    reportTemplate.scrollIntoView({ behavior: "smooth", block: "start" });
});

addRecipientButton.addEventListener("click", () => {
    const recipientRow = document.createElement("div");
    recipientRow.classList.add("additional-recipient");

    const labelRow = document.createElement("div");
    labelRow.classList.add("recipients-label-row");

    const label = document.createElement("span");
    label.classList.add("additional-recipient-label");
    label.textContent = "Additional recipient";

    const removeButton = document.createElement("button");
    removeButton.classList.add("remove-recipient-button");
    removeButton.type = "button";
    removeButton.textContent = "-";

    const input = document.createElement("input");
    input.classList.add("report-email");
    input.type = "email";
    input.placeholder = "name@example.com";

    removeButton.addEventListener("click", () => {
        recipientRow.remove();
    });

    labelRow.append(label, removeButton);
    recipientRow.append(labelRow, input);
    extraRecipients.append(recipientRow);
    input.focus();
});

submitReportButton.addEventListener("click", () => {
    const recipientEmails = Array.from(document.querySelectorAll(".report-email"))
        .map((input) => input.value.trim())
        .filter((email) => email !== "");

    const report = {
        title: reportTitle.value,
        problemLevel: problemLevel.value,
        emails: recipientEmails,
        notes: reportNotes.value,
        createdAt: new Date().toISOString()
    };

    tickets.push(report);
    openTicketCount.textContent = tickets.length;
    renderTickets();
});

function renderTickets() {
    ticketList.innerHTML = "";
    emptyTickets.hidden = tickets.length > 0;

    tickets.forEach((ticket) => {
        const ticketCard = document.createElement("article");
        ticketCard.classList.add("ticket-card");
        ticketCard.classList.add(`ticket-${ticket.problemLevel || "none"}`);

        const title = document.createElement("h3");
        title.textContent = ticket.title || "Untitled report";

        const notes = document.createElement("p");
        notes.textContent = ticket.notes || "No notes added.";

        const meta = document.createElement("div");
        meta.classList.add("ticket-meta");

        const level = document.createElement("span");
        level.classList.add("ticket-pill");
        level.classList.add(`ticket-pill-${ticket.problemLevel || "none"}`);
        level.textContent = ticket.problemLevel || "No level";

        const date = document.createElement("span");
        date.classList.add("ticket-pill");
        date.textContent = new Date(ticket.createdAt).toLocaleString();

        const email = document.createElement("span");
        email.classList.add("ticket-pill");
        email.textContent = ticket.emails.length > 0
            ? `Report to: ${ticket.emails.join(", ")}`
            : "No email";

        meta.append(level, email, date);
        ticketCard.append(title, notes, meta);
        ticketList.append(ticketCard);
    });
}
