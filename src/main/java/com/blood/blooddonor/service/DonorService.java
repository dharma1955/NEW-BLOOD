package com.blood.blooddonor.service;

import com.blood.blooddonor.model.Donor;
import com.blood.blooddonor.repository.DonorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonorService {

    private final DonorRepository donorRepository;

    public DonorService(DonorRepository donorRepository) {
        this.donorRepository = donorRepository;
    }

    // Get all donors
    public List<Donor> getAllDonors() {
        return donorRepository.findAll();
    }

    // Filter by blood group
    public List<Donor> getDonorsByBloodType(String bloodType) {
        return donorRepository.findByBloodType(bloodType);
    }

    // Donor login
    public Donor login(String username, String password) {
        Donor donor = donorRepository.findByUsername(username);

        if (donor != null && donor.getPassword().equals(password)) {
            return donor;
        }

        return null;
    }

    // Get donor by ID
    public Donor getDonorById(Long id) {
        return donorRepository.findById(id).orElse(null);
    }
}