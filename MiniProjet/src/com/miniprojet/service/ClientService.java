package com.miniprojet.service;

import com.miniprojet.entities.Client;
import java.util.List;

public interface ClientService {
    Client addClient(Client c);
    Client updateClient(Long id, Client c);
    void deleteClient(Long id);
    Client getClientById(Long id);
    List<Client> getClientsByName(String nom);
    List<Client> getAllClients();
}
