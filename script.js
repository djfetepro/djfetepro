document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Merci pour votre demande ! DJFêtePro vous contactera sous peu.');
    this.submit();
});
