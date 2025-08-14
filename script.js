function fetchUsers() {
    const userContainer = document.getElementById("user-container");
    const errorMessage = document.getElementById("error-message");

    userContainer.innerHTML = "";
    errorMessage.textContent = "";

    fetch("users.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP error! Status: " + response.status);
            }
            return response.json(); // ✅ Directly parse JSON
        })
        .then(users => {
            users.forEach(user => {
                const card = document.createElement("div");
                card.classList.add("user-card");
                card.innerHTML = `
                    <img src="https://i.pravatar.cc/150?u=${user.id}" class="avatar" alt="User Avatar">
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Phone:</strong> ${user.phone}</p>
                    <p><strong>Website:</strong> ${user.website}</p>
                    <p><strong>City:</strong> ${user.address.city}</p>
                `;
                userContainer.appendChild(card);
            });
        })
        .catch(error => {
            errorMessage.textContent = "Failed to load user data: " + error.message;
            console.error(error);
        });
}

window.onload = fetchUsers;
