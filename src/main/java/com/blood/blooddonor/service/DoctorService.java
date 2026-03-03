package com.blood.blooddonor.service;

import com.blood.blooddonor.model.Doctor;
import com.blood.blooddonor.repository.DoctorRepository;
import org.springframework.stereotype.Service;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    // Doctor login
    public Doctor login(String username, String password) {
        Doctor doctor = doctorRepository.findByUsername(username);

        if (doctor != null && doctor.getPassword().equals(password)) {
            return doctor;
        }

        return null;
    }

    // Get doctor by ID
    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id).orElse(null);
    }
}