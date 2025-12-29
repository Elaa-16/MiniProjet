package com.miniprojet.api;

import com.miniprojet.entities.Client;
import com.miniprojet.service.ClientServiceImpl;

import javax.ws.rs.*;
import javax.ws.rs.core.MediaType;
import java.util.List;

@Path("/")
public class RestRouter {

    private ClientServiceImpl service = new ClientServiceImpl();

    @Path("/add/client")
    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Client addClient(Client client) {
        return service.addClient(client);
    }

    @Path("/update/client/{id}")
    @PUT
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Client updateClient(@PathParam("id") Long id, Client client) {
        return service.updateClient(id, client);
    }

    @Path("/delete/client/{id}")
    @DELETE
    public void deleteClient(@PathParam("id") Long id) {
        service.deleteClient(id);
    }

    @Path("/client/{id}")
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Client getClientById(@PathParam("id") Long id) {
        return service.getClientById(id);
    }

    @Path("/clients")
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public List<Client> getAllClients() {
        return service.getAllClients();
    }

    @Path("/clients/search")
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public List<Client> searchByName(@QueryParam("nom") String nom) {
        return service.getClientsByName(nom);
    }
}
