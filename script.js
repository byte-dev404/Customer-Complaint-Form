const form = document.getElementById('form');
const fullname = document.getElementById('full-name');
const email = document.getElementById('email');
const orderNo = document.getElementById('order-no');
const productCode = document.getElementById('product-code');
const quantity = document.getElementById('quantity');

const complaintsGroup = document.getElementById('complaints-group');
const complaintsCheckboxes = complaintsGroup.querySelectorAll('input[type=checkbox]');
const otherComplaint = document.getElementById('other-complaint');
const complaintDescription = document.getElementById('complaint-description');

const solutionsGroup = document.getElementById('solutions-group');
const solutionRadios = document.querySelectorAll('input[type=radio]');
const otherSolution = document.getElementById('other-solution');
const solutionsDescription = document.getElementById('solution-description');

function validateForm() {
    return {
        'full-name': fullname.value.trim().length > 0,
        // Allows any valid email /^[^@]+@[^@]+\.[^@]+$/
        // Allow only valid gmails /^.+(?:@gmail\.com)$/
        'email': /^.+(?:@gmail\.com)$/.test(email.value),
        'order-no': /^2024\d{6}$/.test(orderNo.value),
        'product-code': /^[a-zA-Z]{2}\d{2}-[a-zA-Z]{1}\d{3}-[a-zA-Z]{2}\d$/.test(productCode.value),
        'quantity': quantity.value > 0,
        'complaints-group': [...complaintsCheckboxes].some(cb => cb.checked),
        'complaint-description': !otherComplaint.checked ? true : complaintDescription.value.length >= 20,
        'solutions-group': [...solutionRadios].some(cb => cb.checked),
        'solution-description': !otherSolution.checked ? true : solutionsDescription.value.length >= 20,
    }
}

function isValid(obj) {
    return Object.values(obj).every(Boolean)
}
function setValidityBorder(el, isValid) {
    el.style.borderColor = isValid ? 'rgb(0, 225, 50)' : 'red';
}

complaintDescription.parentElement.style.display = 'none';
solutionsDescription.parentElement.style.display = 'none';

fullname.addEventListener('change', () => {
    setValidityBorder(fullname, validateForm()['full-name'])
})

email.addEventListener('change', () => {
    setValidityBorder(email, validateForm()['email'])
})

orderNo.addEventListener('change', () => {
    setValidityBorder(orderNo, validateForm()['order-no'])
})

productCode.addEventListener('change', () => {
    setValidityBorder(productCode, validateForm()['product-code'])
})

quantity.addEventListener('change', () => {
    setValidityBorder(quantity, validateForm()['quantity'])
})

complaintsGroup.addEventListener('change', () => {
    setValidityBorder(complaintsGroup, validateForm()['complaints-group'])
})

otherComplaint.addEventListener('change', () => {
    complaintDescription.parentElement.style.display = otherComplaint.checked ? 'block' : 'none';
})

complaintDescription.addEventListener('change', () => {
    if (otherComplaint.checked) {
        setValidityBorder(complaintDescription, validateForm()["complaint-description"])
    }
})

solutionsGroup.addEventListener('change', () => {
    setValidityBorder(solutionsGroup, validateForm()["solutions-group"])
    solutionsDescription.parentElement.style.display = otherSolution.checked ? 'block' : 'none';
})

solutionsDescription.addEventListener('change', () => {
    if (otherSolution.checked) {
        setValidityBorder(solutionsDescription, validateForm()['solution-description'])
    }
})

form.addEventListener('submit', e => {
    e.preventDefault()

    const results = validateForm()
    setValidityBorder(fullname, results['full-name']);
    setValidityBorder(email, results['email']);
    setValidityBorder(orderNo, results['order-no']);
    setValidityBorder(productCode, results['product-code']);
    setValidityBorder(quantity, results['quantity']);
    setValidityBorder(complaintsGroup, results['complaints-group']);
    if (otherComplaint.checked) {
        setValidityBorder(complaintDescription, results['complaint-description']);
    }
    setValidityBorder(solutionsGroup, results['solutions-group']);
    if (otherSolution.checked) {
        setValidityBorder(solutionsDescription, results['solution-description']);
    }
    
    if (isValid(results)) {
        alert("Form submited successfully!");
        form.reset();

        [fullname,email,orderNo,productCode,quantity,complaintsGroup,complaintDescription,solutionsGroup,solutionsDescription].forEach(el => el.style.borderColor = "");

        complaintDescription.parentElement.style.display = 'none';
        solutionsDescription.parentElement.style.display = 'none';
    }
})