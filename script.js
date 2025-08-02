function getContacts() {
	let data = localStorage.getItem("contacts");
	return data ? JSON.parse(data) : [];
}

function saveContacts(data) {
	localStorage.setItem("contacts", JSON.stringify(data));
}

function showContacts() {
	let contacts = getContacts();
	let html = "";

	contacts.forEach((contact, index) => {
		html += `<li>
			<strong>${contact.name}</strong> — ${contact.phone} (ID: ${contact.id})
			<span class="close" onclick="deleteContact(${index})">Х</span>
		</li>`;
	});

	$("#contact-list").html(html);
}

function showMessage(text, type = "info") {
	let $msg = $(".msg");
	$msg.removeClass("hidden");

	$msg.text(text);

	switch (type) {
		case "error":
			$msg.css("background-color", "#ff5c5c");
			break;
		case "success":
			$msg.css("background-color", "#51e07e");
			break;
		default:
			$msg.css("background-color", "rgba(0,0,0,0.4)");
	}

	clearTimeout(window.msgTimer);
	window.msgTimer = setTimeout(() => {
		$msg.addClass("hidden");
	}, 5000);
}

function addContact() {
	let name = $("#name").val().trim();
	let phone = $("#phone").val().trim();
	let id = $("#contact-id").val().trim();

	if (!name || !phone || !id) {
		showMessage("Будь ласка, заповніть всі поля!", "error");
		return;
	}

	let contacts = getContacts();

	if (contacts.some(c => c.name === name)) {
		showMessage("Контакт з таким ім'ям вже існує!", "error");
		return;
	}

	if (contacts.some(c => c.phone === phone)) {
		showMessage("Контакт з таким номером вже існує!", "error");
		return;
	}

	if (contacts.some(c => c.id === id)) {
		showMessage("Контакт з таким ID вже існує!", "error");
		return;
	}

	contacts.push({ name, phone, id });
	saveContacts(contacts);
	showContacts();

	$("#name").val("");
	$("#phone").val("");
	$("#contact-id").val("");

	showMessage("Контакт додано успішно!", "success");
}

function deleteContact(index) {
	let contacts = getContacts();
	contacts.splice(index, 1);
	saveContacts(contacts);
	showContacts();
}

$(".btn-add").on("click", addContact);

showContacts();
