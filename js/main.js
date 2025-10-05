var productNameInput = document.getElementById('productName')
var productPriceInput = document.getElementById('productPrice')
var productCategoryInput = document.getElementById('productCategory')
var productDescInput = document.getElementById('productDesc')
var searchInput = document.getElementById('searchInput')
var productImageInput = document.getElementById('productImage')
var nameMsg = document.getElementById('nameMsg')
var categoryMsg = document.getElementById('categoryMsg')
var priceMsg = document.getElementById('priceMsg')
var descMsg = document.getElementById('descMsg')
var imageMsg = document.getElementById('imageMsg')
var globalMsg = document.getElementById('globalMsg')
var myRow = document.getElementById('rowData')
var addBtn = document.getElementById('addBtn')
var updateBtn = document.getElementById('updateBtn')
var currentIndex;

if (localStorage.getItem('list')) {
    var productList = JSON.parse(localStorage.getItem('list'))
    displayProducts()
} else {
    var productList = []
}



function addProduct() {
    if (
     validationForAllInputs(productNameInput , 'nameMsg')&&
     validationForAllInputs(productCategoryInput , 'categoryMsg')&&
     validationForAllInputs(productDescInput, 'descMsg')&&
     validationForAllInputs(productPriceInput , 'priceMsg')
    
    ) {
        var product = {
            name: productNameInput.value,
            price: productPriceInput.value,
            category: productCategoryInput.value,
            desc: productDescInput.value,
            image: productImageInput.files[0].name
        }


        productList.push(product)
        localStorage.setItem('list', JSON.stringify(productList))

        clearInputs()
        displayProducts()
        globalMsg.classList.replace('d-block', 'd-none')

    } else {
        globalMsg.classList.replace('d-none', 'd-block')

    }
}


function clearInputs() {
    productNameInput.value = ''
    productPriceInput.value = ''
    productCategoryInput.value = ''
    productDescInput.value = ''

    productNameInput.classList.remove('is-valid')
    productCategoryInput.classList.remove('is-valid')
    productPriceInput.classList.remove('is-valid')
    productDescInput.classList.remove('is-valid')
    productImageInput.classList.remove('is-valid')
}


function displayProducts() {
    if (productList.length == 0) {
        myRow.innerHTML = '<h2 class="text-center">products list is empty add more products 😁</h2>'

    } else {



        var cartona = ''


        for (var i = 0; i < productList.length; i++) {

            cartona += `  
        <div class="col-md-3">
            <div class=" bg-white rounded-3 p-2">
                <img class="w-100" src="./images/${productList[i].image} " alt="">
                <div class="p-3">
                    <h3>${productList[i].name}</h3>
                    <h4>${productList[i].category}</h4>
                    <p>${productList[i].desc.split(' ').slice(0, 11).join(' ')} .....</p>
                    <h5>price : ${productList[i].price} $</h5>
                    <button onclick="kobry(${i})" class="btn btn-warning w-100 my-3">update product</button>
                    <button onclick="deleteProduct(${i})" class="btn btn-danger w-100">delete product</button>
                </div>
            </div>
        </div>
        `
        }


        myRow.innerHTML = cartona
    }

}


function kobry(index) {
    currentIndex = index
    productNameInput.value = productList[currentIndex].name
    productPriceInput.value = productList[currentIndex].price
    productCategoryInput.value = productList[currentIndex].category
    productDescInput.value = productList[currentIndex].desc

    addBtn.classList.replace('d-block', 'd-none')
    updateBtn.classList.replace('d-none', 'd-block')
}

function updateProduct() {
    productList[currentIndex].name = productNameInput.value
    productList[currentIndex].price = productPriceInput.value
    productList[currentIndex].category = productCategoryInput.value
    productList[currentIndex].desc = productDescInput.value
    productList[currentIndex].image = productImageInput.files[0].name

    addBtn.classList.replace('d-none', 'd-block')
    updateBtn.classList.replace('d-block', 'd-none')

    localStorage.setItem('list', JSON.stringify(productList))
    displayProducts()
}

function deleteProduct(index) {

    productList.splice(index, 1)

    displayProducts()
    localStorage.setItem('list', JSON.stringify(productList))


}


function searchProducts() {
    var searchValue = searchInput.value
    var cartona = ''
    for (var i = 0; i < productList.length; i++) {
        if (productList[i].name.toLowerCase().includes(searchValue.toLowerCase())) {
            cartona += `  
        <div class="col-md-3">
            <div class=" bg-white rounded-3 p-2">
                <img class="w-100" src="./images/${productList[i].image}" alt="">
                <div class="p-3">
                    <h3>${productList[i].name.replace(searchValue, `<span class="text-success">${searchValue}</span>`)}</h3>
                    <h4>${productList[i].category}</h4>
                    <p>${productList[i].desc.split(' ').slice(0, 11).join(' ')} .....}</p>
                    <h5>price : ${productList[i].price} $</h5>
                    <button onclick="kobry(${i})" class="btn btn-warning w-100 my-3">update product</button>
                    <button onclick="deleteProduct(${i})" class="btn btn-danger w-100">delete product</button>
                </div>
            </div>
        </div>
        `
        }
    }
    myRow.innerHTML = cartona
}





// regex , element
function validationForAllInputs(element , msg ) {
    var text = element.value
    var message = document.getElementById(msg)
    var regex={
        productName:/^[A-Z][a-z]{4,10}$/,
        productCategory:  /^(camera|laptop|tv|mobile)$/i,
        productDesc:/^[a-zA-Z]{10,}$/m,
        productPrice:/^([1-9][0-9][0-9]|1000)$/,
        productImage:/^.+\.(jpg|jpeg)$/
    }  
    
    

    if ( regex[element.id].test(text)) {
        element.classList.remove('is-invalid')
        element.classList.add('is-valid')
        message.classList.replace('d-block', 'd-none')
        return true

    } else {
        element.classList.remove('is-valid')
        element.classList.add('is-invalid')
        message.classList.replace('d-none', 'd-block')
        return false
    }
}


