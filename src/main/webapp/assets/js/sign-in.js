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

async function signIn() {
    Notiflix.Loading.pulse("Wait...", {
        clickToClose: false,
        svgColor: '#0284c7'
    });

    let email = document.getElementById("loginEmail");
    let password = document.getElementById("loginPassword");

    const userLoginObj = {
        email: email.value,
        password: password.value
    }

    try {
        const response = await fetch("api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userLoginObj)
        });


        if (response.ok) {
            const data = await response.json();
            if(data.status){
                Notiflix.Loading.remove();
                showalert("NexGen", `${data.message}`, "success");

            }else{
                Notiflix.Notify.failure(data.message,{
                    position:'center-top'
                });

            }
        } else {
            Notiflix.Notify.failure("Login failed! Please try again",{
                position:'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message,{
            position:'center-top'
        });
    }finally {
        Notiflix.Loading.remove(1000);
    }
}
