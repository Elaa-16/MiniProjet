package com.miniprojet.service;

import com.miniprojet.entities.Client;

import javax.persistence.EntityManager;
import javax.persistence.EntityManagerFactory;
import javax.persistence.Persistence;
import java.util.List;

public class ClientServiceImpl implements ClientService {

	private static EntityManagerFactory emf = Persistence.createEntityManagerFactory("MiniProjet");

	private EntityManager em = emf.createEntityManager();

	@Override
	public Client addClient(Client c) {
		try {
			if (!em.getTransaction().isActive())
				em.getTransaction().begin();
			em.persist(c);
			em.getTransaction().commit();
			em.clear();
			return c;
		} catch (Exception e) {
			if (em.getTransaction().isActive())
				em.getTransaction().rollback();
			return null;
		}
	}

	@Override
	public Client updateClient(Long id, Client c) {
		try {
			if (!em.getTransaction().isActive())
				em.getTransaction().begin();
			Client existing = em.find(Client.class, id);
			if (existing != null) {
				existing.setCin(c.getCin());
				existing.setNom(c.getNom());
				existing.setEmail(c.getEmail());
				em.getTransaction().commit();
				em.clear();
				return existing;
			}
			return null;
		} catch (Exception e) {
			if (em.getTransaction().isActive())
				em.getTransaction().rollback();
			return null;
		}
	}

	@Override
	public void deleteClient(Long id) {
		try {
			if (!em.getTransaction().isActive())
				em.getTransaction().begin();
			Client c = em.find(Client.class, id);
			if (c != null) {
				em.remove(c);
			}
			em.getTransaction().commit();
			em.clear();
		} catch (Exception e) {
			if (em.getTransaction().isActive())
				em.getTransaction().rollback();
		}
	}

	@Override
	public Client getClientById(Long id) {
		try {
			return em.find(Client.class, id);
		} catch (Exception e) {
			return null;
		}
	}

	@Override
	public List<Client> getClientsByName(String nom) {
		try {
			return em.createQuery("SELECT c FROM Client c WHERE c.nom LIKE :nom", Client.class)
					.setParameter("nom", "%" + nom + "%").getResultList();
		} catch (Exception e) {
			return null;
		}
	}

	@Override
	public List<Client> getAllClients() {
		try {
			return em.createQuery("SELECT c FROM Client c", Client.class).getResultList();
		} catch (Exception e) {
			return null;
		}
	}
}
