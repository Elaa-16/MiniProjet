const API_BASE = "http://localhost:8080/MiniProjet/MiniProjet/api";

const API_ADD = `${API_BASE}/add/client`;
const API_UPDATE = id => `${API_BASE}/update/client/${id}`;
const API_DELETE = id => `${API_BASE}/delete/client/${id}`;
const API_GET = id => `${API_BASE}/client/${id}`;
const API_ALL = `${API_BASE}/clients`;
const API_SEARCH = nom => `${API_BASE}/clients/search?nom=${encodeURIComponent(nom)}`;

let editingId = null;
let deleteClientId = null;


function openModal(clientId) {
    deleteClientId = clientId;
    document.getElementById('deleteModal').classList.add('show');
}

function closeModal() {
    document.getElementById('deleteModal').classList.remove('show');
    deleteClientId = null;
}

function confirmDelete() {
    if (deleteClientId !== null) {
        fetch(API_DELETE(deleteClientId), { method: "DELETE" })
            .then(() => {
                fetchClients();
                afficherMessage('client-result', 'Client supprimé avec succès !', 'success');
                closeModal();
            })
            .catch(err => {
                console.error("Erreur deleteClient:", err);
                afficherMessage('client-result', 'Erreur lors de la suppression', 'error');
                closeModal();
            });
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('deleteModal');
    if (event.target === modal) {
        closeModal();
    }
}


function fetchClients() {
    fetch(API_ALL)
        .then(res => res.json())
        .then(clients => {
            const tbody = document.querySelector("#clients-table tbody");
            if (clients.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="empty-state">Aucun client enregistré</td></tr>`;
                return;
            }
            tbody.innerHTML = clients.map(client => `
                <tr id="row-${client.id}" ${editingId === client.id ? 'class="editing"' : ''}>
                    <td>${client.id}</td>
                    <td>${editingId === client.id ? 
                        `<input type="text" class="edit-input" id="edit-cin-${client.id}" value="${client.cin}" maxlength="8">` : 
                        client.cin}
                    </td>
                    <td>${editingId === client.id ? 
                        `<input type="text" class="edit-input" id="edit-nom-${client.id}" value="${client.nom}">` : 
                        client.nom}
                    </td>
                    <td>${editingId === client.id ? 
                        `<input type="email" class="edit-input" id="edit-email-${client.id}" value="${client.email || ''}">` : 
                        (client.email || '')}
                    </td>
                    <td>
                        <div class="actions">
                            ${editingId === client.id ? `
                                <button class="btn-save" onclick="sauvegarderModif(${client.id})">Enregistrer</button>
                                <button class="btn-cancel" onclick="annulerModif()">Annuler</button>
                            ` : `
                                <button class="btn-edit" onclick="editClient(${client.id})">Modifier</button>
                                <button class="btn-delete" onclick="openModal(${client.id})">Supprimer</button>
                            `}
                        </div>
                    </td>
                </tr>
            `).join('');
        })
        .catch(err => {
            console.error("Erreur fetchClients:", err);
            afficherMessage('client-result', 'Erreur de connexion au serveur', 'error');
        });
}

document.getElementById("form-ajout-client").addEventListener("submit", e => {
    e.preventDefault();
    const client = {
        cin: document.getElementById("cin").value.trim(),
        nom: document.getElementById("nom").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    if (client.cin.length !== 8) {
        afficherMessage('client-result', 'Le CIN doit contenir exactement 8 caractères', 'error');
        return;
    }

    fetch(API_ADD, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client)
    })
    .then(res => res.json())
    .then(() => {
        fetchClients();
        e.target.reset();
        afficherMessage('client-result', 'Client ajouté avec succès !', 'success');
    })
    .catch(err => {
        console.error("Erreur addClient:", err);
        afficherMessage('client-result', 'Erreur lors de l\'ajout du client', 'error');
    });
});


function editClient(id) {
    if (editingId !== null) {
        alert('Veuillez terminer la modification en cours');
        return;
    }
    editingId = id;
    fetchClients();
}


function sauvegarderModif(id) {
    const cin = document.getElementById(`edit-cin-${id}`).value.trim();
    const nom = document.getElementById(`edit-nom-${id}`).value.trim();
    const email = document.getElementById(`edit-email-${id}`).value.trim();
    
    if (cin.length !== 8) {
        alert('Le CIN doit contenir exactement 8 caractères');
        return;
    }
    
    if (!nom) {
        alert('Le nom est obligatoire');
        return;
    }
    
    fetch(API_UPDATE(id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cin, nom, email })
    })
    .then(() => {
        editingId = null;
        fetchClients();
        afficherMessage('client-result', 'Client modifié avec succès !', 'success');
    })
    .catch(err => {
        console.error("Erreur updateClient:", err);
        afficherMessage('client-result', 'Erreur lors de la modification', 'error');
    });
}


function annulerModif() {
    editingId = null;
    fetchClients();
}


document.getElementById("btn-search-id").addEventListener("click", () => {
    let id = parseInt(document.getElementById("search-id").value.trim(), 10);
    if (isNaN(id)) {
        afficherMessage('client-result', 'ID invalide', 'error');
        return;
    }

    fetch(API_GET(id))
        .then(res => {
            if (!res.ok) throw new Error(`Client non trouvé (status ${res.status})`);
            return res.json();
        })
        .then(client => {
            const message = `<strong>Client trouvé :</strong><br>ID: ${client.id}, CIN: ${client.cin}, Nom: ${client.nom}, Email: ${client.email || 'N/A'}`;
            afficherMessage('client-result', message, 'info');
        })
        .catch(err => {
            console.error(err);
            afficherMessage('client-result', 'Aucun client trouvé avec cet ID', 'error');
        });
});


document.getElementById("btn-search-name").addEventListener("click", () => {
    const nom = document.getElementById("search-name").value.trim();
    if (!nom) {
        afficherMessage('search-result-name', 'Veuillez entrer un nom à rechercher', 'error');
        return;
    }
    
    fetch(API_SEARCH(nom))
        .then(res => res.json())
        .then(clients => {
            if (clients.length === 0) {
                afficherMessage('search-result-name', 'Aucun client trouvé avec ce nom', 'error');
            } else {
                const message = `<strong>${clients.length} client(s) trouvé(s) :</strong><br>` + 
                    clients.map(c => `ID: ${c.id}, CIN: ${c.cin}, Nom: ${c.nom}, Email: ${c.email || 'N/A'}`).join("<br>");
                afficherMessage('search-result-name', message, 'info');
            }
        })
        .catch(err => {
            console.error("Erreur searchByName:", err);
            afficherMessage('search-result-name', 'Erreur lors de la recherche', 'error');
        });
});


function afficherMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    element.innerHTML = `<div class="result-message result-${type}">${message}</div>`;
    
    setTimeout(() => {
        element.innerHTML = '';
    }, 5000);
}

fetchClients();