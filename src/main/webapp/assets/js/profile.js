// Tab switching functionality
document.addEventListener('DOMContentLoaded', function () {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab + '-tab').classList.add('active');
        });
    });

    // Prevent form submission on Enter key
    const forms = document.querySelectorAll('.form-input, .form-select');
    forms.forEach(input => {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
            }
        });
    });

});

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

window.addEventListener("load", async () => {
    Notiflix.Loading.pulse("Data is loading", {
        clickToClose: false,
        svgColor: '#0284c7'
    });
    try {
        await getCities();
        await loadUserData();
        await loadAddress();
    } finally {
        Notiflix.Loading.remove();
    }
});


async function loadAddress() {

    try {
        const response = await fetch("api/profile/addresses");
        if (response.ok) {
            const data = await response.json();

            const list = document.getElementById("addressGrid");

            data.addresses.forEach(address => {
                const card = document.createElement("div");
                card.className = "address-card" + (address.isPrimary === true ? "primary-address" : "secondary-address");
                card.innerHTML = `
                    <div class="address-card + ${address.isPrimary === true ? "primary-address" : "secondary-address"}">
                        <div class="address-header">
                            <h3 class="address-title">Address <span class="${address.isPrimary === true ? "primary-badge" : ""}" >${address.isPrimary === true ? "Primary" : ""}</span></h3>
                            <hr/>
                            
                        </div>
                        <div class="address-body">
                            <p class="address-name">${address.fullName}</p>
                            <p class="address-line" id="lineOne">${address.lineOne}</p>
                            <p class="address-line" id="lineTwo">${address.lineTwo}</p>
                            <p class="address-line" id="postalCode">${address.postalCode}</p>
                            <p class="address-line" >${address.cityName}</p>
                            <p class="address-mobile"> ${address.mobile}</p>
                        </div>
                        <div class="address-actions">
                            <a href="#address" class="address-action" id="editAddress" onclick="loadAddressData('${address.id}',
                                                                                                                '${address.fullName}',
                                                                                                                '${address.lineOne}',
                                                                                                                '${address.lineTwo}',
                                                                                                                '${address.postalCode}',
                                                                                                                '${address.cityId}',
                                                                                                                '${address.mobile}',
                                                                                                                '${address.isPrimary}');">Edit</a>
                            <a href="#address" class="address-action" onclick="makePrimary(${address.id})">${address.isPrimary === true ? "" : "Set as Primary"}</a>
                            <a href="#address" class="address-action" onclick="deleteAddress(${address.id})">Remove</a>
                        </div>
                        </div>
                  `;
                list.appendChild(card);
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    } finally {
        Notiflix.Loading.remove();
    }
}

function loadAddressData(a_id, fullName, lineOne, lineTwo, postalCode, cityId, mobile, isPrimary) {
    const addressId = document.getElementById('addressId');
    const fullNameField = document.getElementById('updatefullName');
    const lineOneField = document.getElementById('updateaddressLineOne');
    const lineTwoField = document.getElementById('updateaddressLineTwo');
    const postalCodeField = document.getElementById('updateaddressPostalCode');
    const cityField = document.getElementById('updatecitySelect');
    const mobileField = document.getElementById('updateaddressMobile');
    const setDefault = document.getElementById('updatesetDefault');

    if (isPrimary === "true") {
        setDefault.checked = true;
    } else {
        setDefault.checked = false;
    }

    addressId.value = a_id;
    fullNameField.value = fullName;
    lineOneField.value = lineOne;
    lineTwoField.value = lineTwo;
    postalCodeField.value = postalCode;
    cityField.value = cityId;
    mobileField.value = mobile;

    console.log(a_id);

    const modalOverlay2 = document.getElementById('modalOverlay2');
    modalOverlay2.classList.add('active');
    setTimeout(() => document.getElementById('fullName').focus(), 100);

}

async function makePrimary(id) {
    const userObject = {
        id: id
    };

    try {
        const response = await fetch("api/profile/setPrimaryAddress", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userObject)
        });
        if (response.ok) {
            const data = await response.json();
            if (data.status) {
                Notiflix.Loading.remove(1000);
                showalert("NexGen", `${data.message}`, "success");

            } else {
                Notiflix.Notify.failure(data.message, {
                    position: 'center-top'
                });
            }
        } else {
            Notiflix.Notify.failure("Address update failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    } finally {
        Notiflix.Loading.remove(1000);
    }
}

async function deleteAddress(id) {
    const userObject = {
        id: id
    };

    try {
        const response = await fetch("api/profile/removeAddresses", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userObject)
        });
        if (response.ok) {
            const data = await response.json();
            if (data.status) {
                Notiflix.Loading.remove(1000);
                showalert("NexGen", `${data.message}`, "success");

            } else {
                Notiflix.Notify.failure(data.message, {
                    position: 'center-top'
                });
            }
        } else {
            Notiflix.Notify.failure("Address remove failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    } finally {
        Notiflix.Loading.remove(1000);
    }

}

async function addNewAddress() {

    let fullName = document.getElementById("fullName");
    let lineOne = document.getElementById("addressLineOne");
    let lineTwo = document.getElementById("addressLineTwo");
    let postalCode = document.getElementById("addressPostalCode");
    let citySelect = document.getElementById("citySelect");
    let mobile = document.getElementById("addressMobile");
    let isPrimary = document.getElementById("setDefault");

    const userObj = {
        fullName: fullName.value,
        lineOne: lineOne.value,
        lineTwo: lineTwo.value,
        postalCode: postalCode.value,
        cityId: citySelect.value,
        mobile: mobile.value,
        isPrimary: !!isPrimary.checked,
    };

    try {
        const response = await fetch("api/profile/addNewAddress", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userObj)
        });
        if (response.ok) {
            const data = await response.json();
            if (data.status) {
                Notiflix.Loading.remove(1000);
                showalert("NexGen", `${data.message}`, "success");

            } else {
                Notiflix.Notify.failure(data.message, {
                    position: 'center-top'
                });
            }
        } else {
            Notiflix.Notify.failure("Address update failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    } finally {
        Notiflix.Loading.remove(1000);
    }

}

async function addressUpdate() {

    let addressId = document.getElementById("addressId");
    let fullName = document.getElementById("updatefullName");
    let lineOne = document.getElementById("updateaddressLineOne");
    let lineTwo = document.getElementById("updateaddressLineTwo");
    let postalCode = document.getElementById("updateaddressPostalCode");
    let citySelect = document.getElementById("updatecitySelect");
    let mobile = document.getElementById("updateaddressMobile");
    let isPrimary = document.getElementById("updatesetDefault");

    const userObject = {
        id: addressId.value,
        fullName: fullName.value,
        lineOne: lineOne.value,
        lineTwo: lineTwo.value,
        postalCode: postalCode.value,
        cityId: citySelect.value,
        mobile: mobile.value,
        isPrimary: !!isPrimary.checked,
    };

    try {
        const response = await fetch("api/profile/updateAddress", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userObject)
        });
        if (response.ok) {
            const data = await response.json();
            if (data.status) {
                Notiflix.Loading.remove(1000);
                showalert("NexGen", `${data.message}`, "success");

            } else {
                Notiflix.Notify.failure(data.message, {
                    position: 'center-top'
                });
            }
        } else {
            Notiflix.Notify.failure("Address update failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    } finally {
        Notiflix.Loading.remove(1000);
    }

}

async function loadUserData() {
    try {
        const response = await fetch("api/profile/user-profile");
        if (response.ok) {
            if (response.redirected) {
                window.location.href = response.url;
                return;
            }
            const data = await response.json();

            document.getElementById("profile-name").innerHTML = `Hello, ${data.user.firstName} `;

            let replacedText = String(data.user.sinceAt).replace("-", " ");
            let since = replacedText.split(" ");
            document.getElementById("member-badge").innerHTML = `Member Since ${since[1]} ${since[0]}`;
            document.getElementById("userId").value = data.user.id;
            document.getElementById("firstName").value = data.user.firstName;
            document.getElementById("lastName").value = data.user.lastName;
            document.getElementById("emailAddress").value = data.user.email;
            document.getElementById("mobile").value = (data.user?.mobile && data.user.mobile !== "undefined") ? data.user.mobile : "";
            document.getElementById("currentPassword").value = data.user.password;
        } else {
            Notiflix.Notify.failure("Profile data loading failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    }
}

async function userDataUpdate() {

    let id = document.getElementById("userId");
    let firstName = document.getElementById("firstName");
    let lastName = document.getElementById("lastName");
    let mobile = document.getElementById("mobile");
    let currentPw = document.getElementById("currentPassword");
    let newPw = document.getElementById("newPassword");
    let confirmPw = document.getElementById("confirmPassword");

    const userObject = {
        id: id.value,
        firstName: firstName.value,
        lastName: lastName.value,
        mobile: mobile.value,
        password: currentPw.value,
        newPassword: newPw.value,
        confirmPassword: confirmPw.value,
    };

    try {
        const response = await fetch("api/profile/updateUserData", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userObject)
        });
        if (response.ok) {
            const data = await response.json();
            if (data.status) {
                Notiflix.Loading.remove(1000);
                showalert("NexGen", `${data.message}`, "success");

            } else {
                Notiflix.Notify.failure(data.message, {
                    position: 'center-top'
                });

            }
        } else {
            Notiflix.Notify.failure("User details update failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    } finally {
        Notiflix.Loading.remove(1000);
    }
}

async function getCities() {
    try {
        const response = await fetch("api/data/cities");
        if (response.ok) {
            const data = await response.json();
            const citySelect = document.getElementById("citySelect");
            const updatecitySelect = document.getElementById("updatecitySelect");
            data.cities.forEach((city) => {
                const option = document.createElement("option");
                option.value = city.id;
                option.innerHTML = city.name;
                citySelect.appendChild(option);

                const option2 = document.createElement("option");
                option2.value = city.id;
                option2.innerHTML = city.name;
                updatecitySelect.appendChild(option2);
            })
        } else {
            Notiflix.Notify.failure("City loading failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    }
}

async function signOut() {
    Notiflix.Loading.pulse("Wait...", {
        clickToClose: false,
        svgColor: '#0284c7'
    });

    try {
        const response = await fetch("api/users/logout", {
            method: "GET",
            credentials: "include"
        });
        if (response.ok) {
            Notiflix.Loading.remove();
            showalert("NexGen", "Logout Successful", "success");
        } else {
            Notiflix.Notify.failure("Something went wrong. Log Out process failed!", {
                position: 'center-top'
            });
        }
    } catch (e) {
        Notiflix.Notify.failure(e.message, {
            position: 'center-top'
        });
    }
}

function showToast(){
    let toast = document.getElementById("toast1");

    toast.textContent = data.message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}