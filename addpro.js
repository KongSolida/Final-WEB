let count = 0;

    function addProduct() {
        let name = document.getElementById("name").value;
        let price = document.getElementById("price").value;
        let qty = document.getElementById("qty").value;
        let category = document.getElementById("category").value;
        let description = document.getElementById("description").value;

        if(name === "" || price === "" || qty === "") {
            alert("Please fill all fields");
            return;
        }

        count++;

        let table = document.getElementById("productTable");

        let row = table.insertRow();
        row.innerHTML = `
            <td>${count}</td>
            <td>${name}</td>
            <td>${price}</td>
            <td>${qty}</td>
            <td>${category}</td>
            <td>${description}</td>
            <td>
                <button class="btn btn-edit">Edit</button>
                <button class="btn btn-delete" onclick="deleteRow(this)">Delete</button>
            </td>
        `;

        // Clear form
        document.getElementById("name").value = "";
        document.getElementById("price").value = "";
        document.getElementById("qty").value = "";
        document.getElementById("description").value = "";
    }

    function deleteRow(btn) {
        btn.parentElement.parentElement.remove();
    }