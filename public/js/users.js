const editModal = new bootstrap.Modal(document.getElementById('editModal'))
const editInputId = document.getElementById('edit-id')
const editInputEmail = document.getElementById('edit-email')
const editInputFirstName = document.getElementById('edit-first-name')
const editInputLastName = document.getElementById('edit-last-name')
const editInputRole = document.getElementById('edit-role')

function edit(item) {
    document.getElementById('edit-error-message').innerText = '';
    const user = JSON.parse(item);
    editInputId.value = user.id
    editInputEmail.value = user.email
    editInputFirstName.value = user.firstName
    editInputLastName.value = user.lastName
    editInputRole.value = user.role
    editModal.show();
}

async function saveChanges() {
    document.getElementById('edit-error-message').innerText = '';
    const editForm = {
        email: editInputEmail.value,
        firstName: editInputFirstName.value,
        lastName: editInputLastName.value,
        role: editInputRole.value,
    }
    try {
        await axios.put(`/users/${editInputId.value}`, editForm);
        editModal.hide();
        window.location.reload();
    } catch (e) {
        document.getElementById('edit-error-message').innerText = e.response.data.data.result[0].message || e.response.data.data.result;
    }
}
