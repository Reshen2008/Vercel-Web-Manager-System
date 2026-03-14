async function addProduct(productName, price, imageUrl, businessId) {
    const { data, error } = await supabase
        .from('products')
        .insert([
            { name: productName, price: price, image_url: imageUrl, business_id: businessId }
        ]);
    
    if (error) alert(error.message);
    else alert("Product Added!");
}