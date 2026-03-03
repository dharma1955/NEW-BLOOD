package com.blood.blooddonor.service;

import com.blood.blooddonor.model.*;
import com.blood.blooddonor.repository.BloodRequestRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BloodRequestService {

    private final BloodRequestRepository bloodRequestRepository;

    public BloodRequestService(BloodRequestRepository bloodRequestRepository) {
        this.bloodRequestRepository = bloodRequestRepository;
    }

    // Send request
    public BloodRequest sendRequest(Doctor doctor, Donor donor) {

        BloodRequest request = new BloodRequest();
        request.setDoctor(doctor);
        request.setDonor(donor);
        request.setStatus("PENDING");
        request.setRequestDate(LocalDateTime.now());

        return bloodRequestRepository.save(request);
    }

    // Get requests for doctor
    public List<BloodRequest> getRequestsByDoctor(Doctor doctor) {
        return bloodRequestRepository.findByDoctor(doctor);
    }

    // Get requests for donor
    public List<BloodRequest> getRequestsByDonor(Donor donor) {
        return bloodRequestRepository.findByDonor(donor);
    }

    // Accept request
    public BloodRequest acceptRequest(Long requestId) {
        BloodRequest request = bloodRequestRepository.findById(requestId).orElse(null);
        if (request != null) {
            request.setStatus("ACCEPTED");
            return bloodRequestRepository.save(request);
        }
        return null;
    }

    // Reject request
    public BloodRequest rejectRequest(Long requestId) {
        BloodRequest request = bloodRequestRepository.findById(requestId).orElse(null);
        if (request != null) {
            request.setStatus("REJECTED");
            return bloodRequestRepository.save(request);
        }
        return null;
    }
}