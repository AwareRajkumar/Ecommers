const editModal = new bootstrap.Modal(document.getElementById('editModal'))
const editInputId = document.getElementById('edit-id')
const editInputOrderNo = document.getElementById('edit-order-no')
const editInputStatus = document.getElementById('edit-status')

function edit(item) {
    document.getElementById('edit-error-message').innerText = '';
    const order = JSON.parse(item);
    editInputId.value = order.id
    editInputOrderNo.value = order.orderNo
    editInputStatus.value = order.status
    editModal.show();
}

async function saveChanges() {
    document.getElementById('edit-error-message').innerText = '';
    const editForm = {
        status: editInputStatus.value,
    }
    try {
        await axios.put(`/orders/${editInputId.value}`, editForm);
        editModal.hide();
        window.location.reload();
    } catch (e) {
        document.getElementById('edit-error-message').innerText = e.response.data.data.result[0].message || e.response.data.data.result;
    }
}
