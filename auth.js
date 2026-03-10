<script>
    let selectedRole = 'member';

    window.onload = () => document.querySelector('.reveal').classList.add('active');

    function setRole(role, btn) {
        selectedRole = role;
        document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    document.getElementById('portalLogin').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('userInput').value;
        const passInput = document.getElementById('passInput').value;
        const btn = e.target.querySelector('button');

        // 1. Kuhaon ang users gikan sa storage
        const registeredUsers = JSON.parse(localStorage.getItem('ysp_users')) || [];

        // 2. ADMIN LOGIN (Default)
        if (selectedRole === 'admin') {
            if (emailInput === 'admin@ysp.org' && passInput === 'admin123') {
                btn.innerHTML = "ACCESS GRANTED...";
                setTimeout(() => { window.location.href = 'admin-management.html'; }, 1000);
                return;
            } else {
                alert("Sayop ang Admin Email o Password!");
                return;
            }
        }

        // 3. MEMBER O LEADER VERIFICATION
        const userFound = registeredUsers.find(u => 
            u.email === emailInput && 
            u.password === passInput && 
            u.role === selectedRole
        );

        btn.innerHTML = "VERIFYING...";

        setTimeout(() => {
            if (userFound) {
                // I-save ang session sa user (para mahibal-an kinsa ang naka-login)
                localStorage.setItem('ysp_current_user', JSON.stringify(userFound));

                // REDIRECTION LOGIC:
                if (userFound.role === 'leader') {
                    // I-redirect sa Chapter Leader Dashboard
                    window.location.href = 'leader-dashboard.html'; 
                } else {
                    // I-redirect sa Member Dashboard
                    window.location.href = 'member-dashboard.html';
                }
            } else {
                alert("Login Failed! Basin sayop imong Role, Email, o Password (12345678).");
                btn.innerHTML = "Verify Identity";
            }
        }, 1000);
    });
</script>