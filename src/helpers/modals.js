const buttons = {
    receiveButton: document.getElementById('receive-button'),
    sendButton: document.getElementById('send-button'),
    generateInvoice: document.getElementById('generate-invoice-button'),
    readInvoice: document.getElementById('read-invoice-button'),
    payInvoice: document.getElementById('pay-invoice-button'),
    closePayModal: document.getElementById('close-pay-modal'),
    closeButtons: document.querySelectorAll('[data-modal-close]')
}

const modals = {
    createInvoiceModal: document.getElementById('create-invoice-modal'),
    showInvoiceModal: document.getElementById('show-invoice-modal'),
    pasteInvoiceModal: document.getElementById('paste-invoice-modal'),
    payInvoiceModal: document.getElementById('pay-invoice-modal')
}

const modalBody = {
    invoiceDetails: document.getElementById('invoice-details'),
    invoicePaid: document.getElementById('invoice-paid')
}

const fields = {
    createInvoiceSats: document.getElementById('create-invoice-sats'),
    createInvoiceMemo: document.getElementById('create-invoice-memo'),
    invoiceGenerated: document.getElementById('invoice-generated'),
    pastedInvoice: document.getElementById('pasted-invoice'),
    amountDetails: document.getElementById('amount-details'),
    memoDetails: document.getElementById('memo-details')
}

const openModal = (modal) => {
    modal.classList.remove('hidden');
}

const closeModal = (modal) => {
    modal.classList.add('hidden');
}

const resetFields = () => {
    modalBody.invoiceDetails.classList.remove('hidden')
    modalBody.invoicePaid.classList.add('hidden')
    buttons.payInvoice.classList.remove('hidden')
    buttons.closePayModal.classList.add('hidden')
    fields.createInvoiceSats.value = ''
    fields.createInvoiceMemo.value = ''
    fields.invoiceGenerated.innerHTML = 'Invoice here'
    fields.pastedInvoice.value = ''
    fields.amountDetails.innerHTML = ''
    fields.memoDetails.innerHTML = ''
}

buttons.receiveButton.addEventListener('click', () => {
    openModal(modals.createInvoiceModal);
})

buttons.generateInvoice.addEventListener('click', () => {
    openModal(modals.showInvoiceModal)
    closeModal(modals.createInvoiceModal)
})

buttons.sendButton.addEventListener('click', () => {
    openModal(modals.pasteInvoiceModal);
})

buttons.readInvoice.addEventListener('click', () => {
    openModal(modals.payInvoiceModal)
    closeModal(modals.pasteInvoiceModal)
})

buttons.payInvoice.addEventListener('click', () => {
    modalBody.invoiceDetails.classList.add('hidden')
    modalBody.invoicePaid.classList.remove('hidden')
    buttons.closePayModal.classList.remove('hidden')
    buttons.payInvoice.classList.add('hidden')
})

/**Evento para hacer que los botones de cerrar modals funcionen */
buttons.closeButtons.forEach((closeButton) => {
    closeButton.addEventListener('click', () => {
        const modalToClose = document.getElementById(closeButton.getAttribute('data-modal-close'))

        if (modalToClose) {
            modalToClose.classList.add('hidden')
        }

        resetFields()
    })
})