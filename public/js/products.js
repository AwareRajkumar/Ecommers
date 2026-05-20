const editModal = new bootstrap.Modal(document.getElementById('editModal'))
const addModal = new bootstrap.Modal(document.getElementById('addModal'))
const editInputId = document.getElementById('edit-id')
const editInputName = document.getElementById('edit-name')
const editInputBrand = document.getElementById('edit-brand')
const editInputCategory = document.getElementById('edit-category')
const editInputDescription = document.getElementById('edit-description')
const editInputQuantity = document.getElementById('edit-quantity')
const editInputPrice = document.getElementById('edit-price')
const editInputImage = document.getElementById('edit-image')
const editInputDeleted = document.getElementById('edit-deleted')
const brands = JSON.parse(document.getElementById('brands').value)
const categories = JSON.parse(document.getElementById('categories').value)

const addInputName = document.getElementById('add-name')
const addInputBrand = document.getElementById('add-brand')
const addInputCategory = document.getElementById('add-category')
const addInputDescription = document.getElementById('add-description')
const addInputQuantity = document.getElementById('add-quantity')
const addInputPrice = document.getElementById('add-price')
const addInputImage = document.getElementById('add-image')


async function addNew() {
    document.getElementById('add-error-message').innerText = '';
    const brand = brands.find(item => item.name === addInputBrand.value)
    const category = categories.find(item => item.name === addInputCategory.value)
    const addForm = {
        name: addInputName.value,
        brandId: brand ? brand.id : '',
        categoryId: category ? category.id : '',
        description: addInputDescription.value,
        quantity: addInputQuantity.value,
        price: addInputPrice.value,
        imageUrl: addInputImage.value,
    }

    try {
        const response = await axios.post(`/products`, addForm);
        console.log(response);
        addModal.hide();
        window.location.reload();
    } catch (e) {
        document.getElementById('add-error-message').innerText = e.response.data.data.result[0].message || e.response.data.data.result;
    }
}


function edit(item) {
    document.getElementById('edit-error-message').innerText = '';
    const product = JSON.parse(item);
    editInputId.value = product.id
    editInputName.value = product.name
    editInputBrand.value = product.brand
    editInputCategory.value = product.category
    editInputDescription.value = product.description
    editInputQuantity.value = product.quantity
    editInputPrice.value = product.price
    editInputImage.value = product.imageUrl
    editInputDeleted.checked = !!product.deletedAt
    editModal.show();
}

async function saveChanges() {
    document.getElementById('edit-error-message').innerText = '';
    const brand = brands.find(item => item.name === editInputBrand.value)
    const category = categories.find(item => item.name === editInputCategory.value)
    const editForm = {
        name: editInputName.value,
        brandId: brand.id,
        categoryId: category.id,
        description: editInputDescription.value,
        quantity: editInputQuantity.value,
        price: editInputPrice.value,
        imageUrl: editInputImage.value,
        isDeleted: editInputDeleted.checked,
    }
    try {
        const response = await axios.put(`/products/${editInputId.value}`, editForm);
        console.log(response);
        editModal.hide();
        window.location.reload();
    } catch (e) {
        document.getElementById('edit-error-message').innerText = e.response.data.data.result[0].message || e.response.data.data.result;
    }
}

async function remove(id) {
    try {
        await axios.delete(`/products/${id}`);
        window.location.reload();
    } catch (e) {
        alert(e.response.data.data.result)
    }
}
