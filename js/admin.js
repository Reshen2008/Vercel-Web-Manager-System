async function createBusiness(businessName, username, password) {
    const { data, error } = await supabase
        .from('profiles')
        .insert([
            { business_name: businessName, username: username, password: password }
        ]);

    if (error) {
        alert("Error: " + error.message);
    } else {
        alert("Business Account Created Successfully!");
    }
}