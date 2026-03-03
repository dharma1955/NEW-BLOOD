package com.blood.blooddonor.controller;

import com.blood.blooddonor.model.*;
import com.blood.blooddonor.service.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/request")
@CrossOrigin(origins = "http://localhost:5173")
public class BloodRequestController {

    private final BloodRequestService bloodRequestService;
    private final DoctorService doctorService;
    private final DonorService donorService;

    public BloodRequestController(BloodRequestService bloodRequestService,
                                  DoctorService doctorService,
                                  DonorService donorService) {
        this.bloodRequestService = bloodRequestService;
        this.doctorService = doctorService;
        this.donorService = donorService;
    }

    // Send request
    @PostMapping("/send")
    public BloodRequest sendRequest(@RequestParam Long doctorId,
                                    @RequestParam Long donorId) {

        Doctor doctor = doctorService.getDoctorById(doctorId);
        Donor donor = donorService.getDonorById(donorId);

        return bloodRequestService.sendRequest(doctor, donor);
    }

    // Get requests for doctor
    @GetMapping("/doctor/{doctorId}")
    public List<BloodRequest> getDoctorRequests(@PathVariable Long doctorId) {
        Doctor doctor = doctorService.getDoctorById(doctorId);
        return bloodRequestService.getRequestsByDoctor(doctor);
    }

    // Get requests for donor
    @GetMapping("/donor/{donorId}")
    public List<BloodRequest> getDonorRequests(@PathVariable Long donorId) {
        Donor donor = donorService.getDonorById(donorId);
        return bloodRequestService.getRequestsByDonor(donor);
    }

    // Accept request
    @PutMapping("/accept/{requestId}")
    public BloodRequest acceptRequest(@PathVariable Long requestId) {
        return bloodRequestService.acceptRequest(requestId);
    }

    // Reject request
    @PutMapping("/reject/{requestId}")
    public BloodRequest rejectRequest(@PathVariable Long requestId) {
        return bloodRequestService.rejectRequest(requestId);
    }
}