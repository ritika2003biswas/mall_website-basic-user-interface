const API_BASE_URL = 'http://localhost:8080/api';

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const messageDiv = document.getElementById('message');
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                username, 
                password, 
                name,
                email,
                phone,
                address
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            messageDiv.textContent = data.message + ' Redirecting to login...';
            messageDiv.className = 'message success';
            
            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            messageDiv.textContent = data.message;
            messageDiv.className = 'message error';
        }
    } catch (error) {
        messageDiv.textContent = 'Error connecting to server. Please try again.';
        messageDiv.className = 'message error';
        console.error('Registration error:', error);
    }
});
