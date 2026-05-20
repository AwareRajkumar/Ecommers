const editModal = new bootstrap.Modal(document.getElementById('editModal'))
const addModal = new bootstrap.Modal(document.getElementById('addModal'))
const editInputId = document.getElementById('edit-id')
const editInputName = document.getElementById('edit-name')
const addInputName = document.getElementById('add-name')

async function addNew() {
    document.getElementById('add-error-message').innerText = '';
    const addForm = {
        name: addInputName.value,
    }

    try {
        await axios.post(`/categories`, addForm);
        addModal.hide();
        window.location.reload();
    } catch (e) {
        document.getElementById('add-error-message').innerText = e.response.data.data.result[0].message || e.response.data.data.result;
    }
}


function edit(item) {
    document.getElementById('edit-error-message').innerText = '';
    const category = JSON.parse(item);
    editInputId.value = category.id
    editInputName.value = category.name
    editModal.show();
}

async function saveChanges() {
    document.getElementById('edit-error-message').innerText = '';
    const editForm = {
        name: editInputName.value,
    }
    try {
        await axios.put(`/categories/${editInputId.value}`, editForm);
        editModal.hide();
        window.location.reload();
    } catch (e) {
        document.getElementById('edit-error-message').innerText = e.response.data.data.result[0].message || e.response.data.data.result;
    }
}

async function remove(id) {
    try {
        await axios.delete(`/categories/${id}`);
        window.location.reload();
    } catch (e) {
        alert(e.response.data.data.result)
    }
}
