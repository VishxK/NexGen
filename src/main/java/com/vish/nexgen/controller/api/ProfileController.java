package com.vish.nexgen.controller.api;

import com.vish.nexgen.dto.UserAddressDTO;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import com.vish.nexgen.annotation.IsUser;
import com.vish.nexgen.dto.UserDTO;
import com.vish.nexgen.service.ProfileService;
import com.vish.nexgen.util.AppUtil;

@Path("/profile")
public class ProfileController {
    @IsUser
    @Path("/addresses")
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadAddresses(@Context HttpServletRequest request) {
        String responseJson = new ProfileService().loadUserAddresses(request);
        return Response.ok().entity(responseJson).build();
    }

    @IsUser
    @Path("/updateUserData")
    @PUT
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateUserData(String jsonData, @Context HttpServletRequest request) {
        UserDTO userDTO = AppUtil.GSON.fromJson(jsonData, UserDTO.class);
        String responseJson = new ProfileService().updateUserData(userDTO, request);
        return Response.ok().entity(responseJson).build();
    }

    @IsUser
    @Path("/addNewAddress")
    @PUT
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addNewAddress(String jsonData, @Context HttpServletRequest request) {
        UserAddressDTO userAddressDTO = AppUtil.GSON.fromJson(jsonData, UserAddressDTO.class);
        String responseJson = new ProfileService().addNewAddress(userAddressDTO, request);
        return Response.ok().entity(responseJson).build();
    }

    @IsUser
    @Path("/updateAddress")
    @PUT
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateAddress(String jsonData, @Context HttpServletRequest request) {
        UserAddressDTO userAddressDTO = AppUtil.GSON.fromJson(jsonData, UserAddressDTO.class);
        String responseJson = new ProfileService().updateAddress(userAddressDTO, request);
        return Response.ok().entity(responseJson).build();
    }

    @IsUser
    @Path("/setPrimaryAddress")
    @PUT
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response setPrimaryAddress(String jsonData, @Context HttpServletRequest request) {
        UserAddressDTO userAddressDTO = AppUtil.GSON.fromJson(jsonData, UserAddressDTO.class);
        String responseJson = new ProfileService().setPrimaryAddress(userAddressDTO, request);
        return Response.ok().entity(responseJson).build();
    }

    @IsUser
    @Path("/removeAddresses")
    @PUT
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response removeAddresses(String jsonData, @Context HttpServletRequest request) {
        UserAddressDTO userAddressDTO = AppUtil.GSON.fromJson(jsonData, UserAddressDTO.class);
        String responseJson = new ProfileService().removeAddresses(userAddressDTO, request);
        return Response.ok().entity(responseJson).build();
    }

    @IsUser
    @Path("/user-profile")
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadUserProfile(@Context HttpServletRequest request) {
        String responseJson = new ProfileService().userProfile(request);
        return Response.ok().entity(responseJson).build();
    }

}
