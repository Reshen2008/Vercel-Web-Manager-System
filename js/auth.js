async function login() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Supabase එකෙන් user ව හොයනවා
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', user)
        .eq('password', pass)
        .single();

    if (error || !data) {
        alert("Login Failed! Check username and password.");
        return;
    }

    // Session එක save කරගන්නවා (කවුද ලොග් වුනේ කියලා මතක තියාගන්න)
    localStorage.setItem('business_id', data.id);
    localStorage.setItem('business_name', data.business_name);

    // උඹ Admin නම් Admin Dashboard එකට යවනවා
    if (user === 'admin') {
        window.location.href = 'admin-dashboard.html';
    } else {
        // නැත්නම් ඒ ඒ business එකේ dashboard එකට යවනවා
        window.location.href = 'business-dashboard.html';
    }
}