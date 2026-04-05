function showalert(title, response, icon) {

    return Swal.fire({
        title: title,
        text: response,
        icon: icon,
        color: "dark"
    }).then(() => {
        window.location.reload();
    });

}