import { getWalletDetails, createInvoice, leerFactura, pagarFactura, verificarInvoice } from "./helpers/api.js"
import { closeModal, openModal, modals } from "./helpers/modals.js";

const saldoElemento = document.getElementById("saldo")

var bolt11 = ""

const actualizarBalance = async () => {
    const walletDetails = await getWalletDetails();
    saldoElemento.innerText = walletDetails.balance / 1000 + ' sats'
}

document.addEventListener('DOMContentLoaded', async (e) => {
    actualizarBalance()
})

document.getElementById('generate-invoice-button').addEventListener('click', async (e) => {
    const amount = document.getElementById('create-invoice-sats').value
    const memo = document.getElementById('create-invoice-memo').value

    const invoice = await createInvoice(amount, memo)
    
    document.getElementById('invoice-generated').innerText = invoice.bolt11
    document.getElementById('codigo-qr').src = "https://api.qrserver.com/v1/create-qr-code/?data=" + invoice.bolt11 + "&amp;size=500x500"

    openModal(modals.showInvoiceModal)
    closeModal(modals.createInvoiceModal)

    const intervalId = setInterval(async () => {
        const estado = await verificarInvoice(invoice.payment_hash)
        console.log(estado)
        if (estado.paid) {
            closeModal(modals.showInvoiceModal)
            actualizarBalance()
            clearInterval(intervalId)
        }
    }, 2000)
})

document.getElementById('read-invoice-button').addEventListener('click', async (e) => {
    bolt11 = document.getElementById('pasted-invoice').value

    const detallesFactura = await leerFactura(bolt11)

    document.getElementById('amount-details').innerHTML = detallesFactura.amount_msat / 1000 + " SATS"
    document.getElementById('memo-details').innerHTML = detallesFactura.description

    console.log(detallesFactura);
    
})

document.getElementById('pay-invoice-button').addEventListener('click', async (e) => {
    const resultado = await pagarFactura(bolt11);

    console.log(resultado);
})