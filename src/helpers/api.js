import { API_URL, ADMIN_KEY, INVOICE_KEY } from "../../env.js";

const fetchData = async (action, type, key, body) => {
    const response = await fetch(API_URL + action, {
        method: type,
        headers: {
            "X-Api-Key": key,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })

    const data = await response.json()

    return data
}

export const getWalletDetails = async () => {
    const data = await fetchData('wallet', 'GET', INVOICE_KEY)

    return data
}

export const createInvoice = async (amount, memo) => {
    
    const data = await fetchData('payments', 'POST', INVOICE_KEY, {
        out: false,
        amount: amount,
        memo: memo,
        expiry: 3600
    })

    return data
}

export const leerFactura = async (bolt11) => {
    const data = await fetchData('payments/decode', 'POST', null, {
        data: bolt11
    })

    return data
}

export const pagarFactura = async (bolt11) => {
    const data = await fetchData('payments', 'POST', ADMIN_KEY, {
        out: true,
        bolt11: bolt11
    })

    return data
}

export const verificarInvoice = async (invoiceHash) => {
    const data = await fetchData('payments/' + invoiceHash);

    return data
}