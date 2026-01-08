document.addEventListener('DOMContentLoaded', () => {

  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const role = document.getElementById('role').value.trim();

      try {
        const response = await axios.post('http://localhost:3000/api/user/signup', {
          name,
          email,
          password,
          role
        });

        console.log(response.data);

        // Store JWT token if returned from backend
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('userId', response.data.user.id);
          localStorage.setItem('email', response.data.user.email);
          localStorage.setItem('role', response.data.user.role);
          localStorage.setItem('name', response.data.user.name);

        }

        // Redirect to signin page after successful signup
        window.location.href = 'signin.html';
      } catch (error) {
        console.error(error.response.data);
        alert(error.response.data.message || 'Signup failed');
      }
    });
  }

  const goToSignIn = document.getElementById('goToSignin');
  if (goToSignIn) {
    goToSignIn.addEventListener('click', () => {
      window.location.href = 'signin.html';
    });
  }

  const signinForm = document.getElementById('signinForm');
  if (signinForm) {
    signinForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      try {
        const response = await axios.post('http://localhost:3000/api/user/signin', {
          email,
          password
        });

        console.log(response.data);
        alert('Signin successful!');

        // Store JWT token along with user info
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('userId', response.data.user.id);
          localStorage.setItem('email', response.data.user.email);
          localStorage.setItem('name', response.data.user.name);
          localStorage.setItem('role', response.data.user.role);
        }

        // Redirect to chat windowa
        // window.location.href = 'http://localhost:3000/booking.html';
        if (response.data.user.role === "admin") {
          // Redirect admin to admin dashboard
          window.location.href = 'admin.html';
         } else {
  // Normal user
         window.location.href = 'booking.html';
}

      } catch (error) {
        console.error(error.response.data);
        alert(error.response.data.message || 'Signin failed');
      }
    });
  }
});