const ConnectionState = document.getElementById('ConnectionState')

window.addEventListener("offline", () => {
    ConnectionState.classList.toggle('hidden', false)
})
window.addEventListener("online", () => {
    ConnectionState.classList.toggle('hidden', true)
})

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
}
