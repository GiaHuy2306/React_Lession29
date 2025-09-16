export async function getAllProduct() {
    const response = await fetch ("http://localhost:3000/products");
    if (!response.ok) {
        throw new Error("Failed");
    }

    const data = await response.json();
    return data;
}