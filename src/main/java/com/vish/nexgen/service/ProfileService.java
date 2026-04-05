package com.vish.nexgen.service;

import com.google.gson.JsonObject;
import com.vish.nexgen.dto.UserAddressDTO;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.ws.rs.core.Context;
import com.vish.nexgen.dto.UserDTO;
import com.vish.nexgen.entity.Address;
import com.vish.nexgen.entity.City;
import com.vish.nexgen.entity.User;
import com.vish.nexgen.util.AppUtil;
import com.vish.nexgen.util.HibernateUtil;
import com.vish.nexgen.validation.Validator;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.Transaction;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import static java.lang.Integer.parseInt;

public class ProfileService {
    public String loadUserAddresses(@Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        HttpSession httpSession = request.getSession(false);
        if (httpSession != null && httpSession.getAttribute("user") != null) {
            User sessionUser = (User) httpSession.getAttribute("user");

            responseObject.addProperty("name", sessionUser.getFirstName() + " " + sessionUser.getLastName());
            responseObject.addProperty("email", sessionUser.getEmail());

            Session hibernateSession = HibernateUtil.getSessionFactory().openSession();
            List<Address> addressList = hibernateSession.createQuery("FROM Address a WHERE a.user=:user ORDER BY id DESC", Address.class)
                    .setParameter("user", sessionUser)
                    .getResultList();

            List<JsonObject> addresses = new ArrayList<>();
            for (Address a : addressList) {
                JsonObject jo = new JsonObject();
                jo.addProperty("id", a.getId());
                jo.addProperty("fullName", a.getFullName());
                jo.addProperty("lineOne", a.getLineOne());
                jo.addProperty("lineTwo", a.getLineTwo());
                jo.addProperty("postalCode", a.getPostalCode());
                jo.addProperty("mobile", a.getMobile());
                jo.addProperty("cityId", a.getCity().getId());
                jo.addProperty("cityName", a.getCity().getName());
                jo.addProperty("isPrimary", a.isPrimary());
                addresses.add(jo);
            }

            responseObject.add("addresses", AppUtil.GSON.toJsonTree(addresses));

            hibernateSession.close();
        }
        return AppUtil.GSON.toJson(responseObject);
    }

    public String userProfile(@Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        boolean status = false;
        String message = "";

        HttpSession httpSession = request.getSession(false);
        User user = (User) httpSession.getAttribute("user");

        UserDTO userDTO = new UserDTO();
        userDTO.setId(user.getId());
        userDTO.setFirstName(user.getFirstName());
        userDTO.setLastName(user.getLastName());
        userDTO.setPassword(user.getPassword());
        userDTO.setEmail(user.getEmail());
        userDTO.setMobile(user.getMobile());

        Session hibernateSession = HibernateUtil.getSessionFactory().openSession();

        LocalDateTime createdAt = user.getCreatedAt();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MMMM");
        String sinceAt = createdAt.format(formatter);
        userDTO.setSinceAt(sinceAt);

        responseObject.add("user", AppUtil.GSON.toJsonTree(userDTO));

        hibernateSession.close();
        responseObject.addProperty("status", status);
        responseObject.addProperty("message", message);
        return AppUtil.GSON.toJson(responseObject);
    }

    public String updateUserData(UserDTO userDTO, @Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        boolean status = false;
        String message = "";

        if (userDTO.getFirstName() == null) {
            message = "First name is required!";
        } else if (userDTO.getFirstName().isBlank()) {
            message = "First name can not be empty!";
        } else if (userDTO.getLastName() == null) {
            message = "Last name is required!";
        } else if (userDTO.getLastName().isBlank()) {
            message = "Last name can not be empty!";
        } else if (userDTO.getMobile() == null || userDTO.getMobile().isBlank()) {
            message = "Mobile is required!";
        } else if (!userDTO.getMobile().matches(Validator.MOBILE_VALIDATION)) {
            message = "Enter valid mobile number!";
        } else if (userDTO.getNewPassword() != null &&
                !userDTO.getNewPassword().isBlank() &&
                !userDTO.getNewPassword().matches(Validator.PASSWORD_VALIDATION)) {
            message = "New password is not valid. \n " +
                    "The password must be at least 8 characters long and include at least one uppercase letter, " +
                    "one lowercase letter, one digit, and one special character";
        } else if (userDTO.getConfirmPassword() != null &&
                !userDTO.getConfirmPassword().isBlank() &&
                !userDTO.getConfirmPassword().matches(Validator.PASSWORD_VALIDATION)) {
            message = "Confirm password is not valid. \n " +
                    "The password must be at least 8 characters long and include at least one uppercase letter, " +
                    "one lowercase letter, one digit, and one special character";
        } else if (userDTO.getNewPassword() != null && userDTO.getConfirmPassword() != null && !userDTO.getConfirmPassword().equals(userDTO.getNewPassword())) {
            message = "New password and confirm password did not match";
        } else {
            HttpSession httpSession = request.getSession(false);
            if (httpSession == null) {
                message = "Please login first";
            } else if (httpSession.getAttribute("user") == null) {
                message = "Please login first";
            } else {
                Session hibernateSession = HibernateUtil.getSessionFactory().openSession();
                User dbUser = hibernateSession.createQuery("FROM User u WHERE u.id=:id", User.class)
                        .setParameter("id", userDTO.getId())
                        .getSingleResult();


                dbUser.setFirstName(userDTO.getFirstName());
                dbUser.setLastName(userDTO.getLastName());
                dbUser.setMobile(userDTO.getMobile());
                dbUser.setPassword(!userDTO.getConfirmPassword().isBlank() ? userDTO.getConfirmPassword() : userDTO.getPassword());


                Transaction transaction = hibernateSession.beginTransaction();
                try {
                    hibernateSession.merge(dbUser);
                    transaction.commit();
                    httpSession.setAttribute("user", dbUser);
                    status = true;
                    message = "Profile details updated successfully...";
                } catch (HibernateException e) {
                    transaction.rollback();
                    message = "Profile details update failed!";
                }

                hibernateSession.close();
            }
        }

        responseObject.addProperty("status", status);
        responseObject.addProperty("message", message);
        return AppUtil.GSON.toJson(responseObject);
    }

    public String addNewAddress(UserAddressDTO userAddressDTO, @Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        boolean status = false;
        String message = "";

        if (userAddressDTO.getFullName() == null) {
            message = "full name is required!";
        } else if (userAddressDTO.getFullName().isBlank()) {
            message = "Full name can not be empty!";
        } else if (userAddressDTO.getLineOne() == null) {
            message = "Address line one is required!";
        } else if (userAddressDTO.getLineOne().isBlank()) {
            message = "Address line one can not be empty!";
        } else if (userAddressDTO.getPostalCode() != null &&
                !userAddressDTO.getPostalCode().isBlank() &&
                !userAddressDTO.getPostalCode().matches(Validator.POSTAL_CODE_VALIDATION)) {
            message = "Enter a valid postal code!";
        } else if (userAddressDTO.getCityId() == null) {
            message = "Please select a city!";
        } else if (userAddressDTO.getMobile() == null || userAddressDTO.getMobile().isBlank()) {
            message = "Mobile is required!";
        } else if (!userAddressDTO.getMobile().matches(Validator.MOBILE_VALIDATION)) {
            message = "Enter valid mobile number!";
        } else {
            HttpSession httpSession = request.getSession(false);
            if (httpSession == null) {
                message = "Please login first";
            } else if (httpSession.getAttribute("user") == null) {
                message = "Please login first";
            } else {
                User sessionUser = (User) httpSession.getAttribute("user");
                Session hibernateSession = HibernateUtil.getSessionFactory().openSession();
                User dbUser = hibernateSession.createNamedQuery("User.getByEmail", User.class)
                        .setParameter("email", sessionUser.getEmail())
                        .getSingleResult();

                Address addressResult = hibernateSession.createQuery("FROM Address a WHERE a.user=:user and a.fullName=:name and a.lineOne=:lineOne and a.postalCode=:postalCode", Address.class)
                        .setParameter("user", dbUser)
                        .setParameter("lineOne", userAddressDTO.getLineOne())
                        .getSingleResultOrNull();


                Address currentAddress;

                if (addressResult != null) {
                    message = "this address already exists!";
                } else {

                    currentAddress = new Address();

                    Address addrPrimaryUpdate = null;
                    if (userAddressDTO.isPrimary()) {
                        addrPrimaryUpdate = hibernateSession.createQuery("FROM Address a WHERE a.isPrimary=:isPrimary", Address.class)
                                .setParameter("isPrimary", true)
                                .getSingleResultOrNull();

                        if (addrPrimaryUpdate != null) {
                            addrPrimaryUpdate.setPrimary(false);
                        }
                    }

                    currentAddress.setFullName(userAddressDTO.getFullName());
                    currentAddress.setLineOne(userAddressDTO.getLineOne());
                    currentAddress.setLineTwo(userAddressDTO.getLineTwo());
                    currentAddress.setPostalCode(userAddressDTO.getPostalCode());
                    currentAddress.setMobile(userAddressDTO.getMobile());
                    currentAddress.setUser(dbUser);
                    currentAddress.setPrimary(userAddressDTO.isPrimary());


                    City city = hibernateSession.find(City.class, userAddressDTO.getCityId());

                    currentAddress.setCity(city);

                    Transaction transaction = hibernateSession.beginTransaction();
                    try {
                        if (addrPrimaryUpdate != null) {
                            hibernateSession.merge(addrPrimaryUpdate);
                        }
                        hibernateSession.merge(dbUser);
                        hibernateSession.persist(currentAddress);
                        transaction.commit();
                        httpSession.setAttribute("user", dbUser);
                        status = true;
                        message = "Address updated successfully...";
                    } catch (HibernateException e) {
                        transaction.rollback();
                        message = "Address update failed!";
                    }

                    hibernateSession.close();

                }

            }
        }

        responseObject.addProperty("status", status);
        responseObject.addProperty("message", message);
        return AppUtil.GSON.toJson(responseObject);

    }

    public String updateAddress(UserAddressDTO userAddressDTO, @Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        boolean status = false;
        String message = "";

        if (userAddressDTO.getFullName() == null) {
            message = "full name is required!";
        } else if (userAddressDTO.getFullName().isBlank()) {
            message = "Full name can not be empty!";
        } else if (userAddressDTO.getLineOne() == null) {
            message = "Address line one is required!";
        } else if (userAddressDTO.getLineOne().isBlank()) {
            message = "Address line one can not be empty!";
        } else if (userAddressDTO.getPostalCode() != null &&
                !userAddressDTO.getPostalCode().isBlank() &&
                !userAddressDTO.getPostalCode().matches(Validator.POSTAL_CODE_VALIDATION)) {
            message = "Enter a valid postal code!";
        } else if (userAddressDTO.getCityId() == null) {
            message = "Please select a city!";
        } else if (userAddressDTO.getMobile() == null || userAddressDTO.getMobile().isBlank()) {
            message = "Mobile is required!";
        } else if (!userAddressDTO.getMobile().matches(Validator.MOBILE_VALIDATION)) {
            message = "Enter valid mobile number!";
        } else {
            HttpSession httpSession = request.getSession(false);
            if (httpSession == null) {
                message = "Please login first";
            } else if (httpSession.getAttribute("user") == null) {
                message = "Please login first";
            } else {
                User sessionUser = (User) httpSession.getAttribute("user");
                Session hibernateSession = HibernateUtil.getSessionFactory().openSession();
                User dbUser = hibernateSession.createNamedQuery("User.getByEmail", User.class)
                        .setParameter("email", sessionUser.getEmail())
                        .getSingleResult();

                Address addressResult = hibernateSession.createQuery("FROM Address a WHERE a.id=:id and a.user=:user and a.lineOne=:lineOne", Address.class)
                        .setParameter("id", userAddressDTO.getId())
                        .setParameter("user", dbUser)
                        .setParameter("lineOne", userAddressDTO.getLineOne())
                        .getSingleResultOrNull();


                Address currentAddress;

                if (addressResult == null) {
                    message = "Not a valid address! Check your address details or try again";
                } else {
                    currentAddress = addressResult;

                    Address addrPrimaryUpdate = null;
                    if (userAddressDTO.isPrimary()) {
                        addrPrimaryUpdate = hibernateSession.createQuery("FROM Address a WHERE a.isPrimary=:isPrimary", Address.class)
                                .setParameter("isPrimary", true)
                                .getSingleResultOrNull();

                        if (addrPrimaryUpdate != null) {
                            addrPrimaryUpdate.setPrimary(false);
                        }
                    }

                    currentAddress.setFullName(userAddressDTO.getFullName());
                    currentAddress.setLineOne(userAddressDTO.getLineOne());
                    currentAddress.setLineTwo(userAddressDTO.getLineTwo());
                    currentAddress.setPostalCode(userAddressDTO.getPostalCode());
                    currentAddress.setMobile(userAddressDTO.getMobile());
                    currentAddress.setUser(dbUser);
                    currentAddress.setPrimary(userAddressDTO.isPrimary());


                    City city = hibernateSession.find(City.class, userAddressDTO.getCityId());

                    currentAddress.setCity(city);

                    Transaction transaction = hibernateSession.beginTransaction();
                    try {
                        if (addrPrimaryUpdate != null) {
                            hibernateSession.merge(addrPrimaryUpdate);
                        }
                        hibernateSession.merge(dbUser);
                        hibernateSession.merge(currentAddress);
                        transaction.commit();
                        httpSession.setAttribute("user", dbUser);
                        status = true;
                        message = "Address updated successfully...";
                    } catch (HibernateException e) {
                        transaction.rollback();
                        message = "Address update failed!";
                    }

                    hibernateSession.close();

                }

            }
        }

        responseObject.addProperty("status", status);
        responseObject.addProperty("message", message);
        return AppUtil.GSON.toJson(responseObject);

    }

    public String setPrimaryAddress(UserAddressDTO userAddressDTO, @Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        boolean status = false;
        String message = "";

        Session hibernateSession = HibernateUtil.getSessionFactory().openSession();

        Address addressResult = hibernateSession.createQuery("FROM Address a WHERE a.id=:id", Address.class)
                .setParameter("id", userAddressDTO.getId())
                .getSingleResultOrNull();

        Address currentAddress;
        currentAddress = addressResult;

        currentAddress.setPrimary(true);


        Address addrPrimaryUpdate;

        addrPrimaryUpdate = hibernateSession.createQuery("FROM Address a WHERE a.isPrimary=:isPrimary", Address.class)
                .setParameter("isPrimary", true)
                .getSingleResultOrNull();

        if (addrPrimaryUpdate != null) {
            addrPrimaryUpdate.setPrimary(false);
        }


        Transaction transaction = hibernateSession.beginTransaction();
        try {
            if (addrPrimaryUpdate != null) {
                hibernateSession.merge(addrPrimaryUpdate);
                hibernateSession.merge(currentAddress);
            }

            transaction.commit();
            status = true;
            message = "Primary Address set successfully...";
        } catch (HibernateException e) {
            transaction.rollback();
            message = "Primary Address set failed!";
        }

        hibernateSession.close();


        responseObject.addProperty("status", status);
        responseObject.addProperty("message", message);
        return AppUtil.GSON.toJson(responseObject);
    }

    public String removeAddresses(UserAddressDTO userAddressDTO, @Context HttpServletRequest request) {
        JsonObject responseObject = new JsonObject();
        boolean status = false;
        String message = "";

        Session hibernateSession = HibernateUtil.getSessionFactory().openSession();

        Address addressResult = hibernateSession.createQuery("FROM Address a WHERE a.id=:id", Address.class)
                .setParameter("id", userAddressDTO.getId())
                .getSingleResultOrNull();

        Address currentAddress;
        currentAddress = addressResult;

        Transaction transaction = hibernateSession.beginTransaction();

        if (addressResult.isPrimary()) {
            message = "Cannot remove primary address...";
        } else {
            try {
                currentAddress.setUser(null);
                currentAddress.setCity(null);
                hibernateSession.merge(currentAddress);
                hibernateSession.remove(currentAddress);
                transaction.commit();
                status = true;
                message = "Address removed successfully...";
            } catch (HibernateException e) {
                transaction.rollback();
                message = "Address remove failed! Try again later...";
            }
            hibernateSession.close();
        }



        responseObject.addProperty("status", status);
        responseObject.addProperty("message", message);
        return AppUtil.GSON.toJson(responseObject);
    }
}
