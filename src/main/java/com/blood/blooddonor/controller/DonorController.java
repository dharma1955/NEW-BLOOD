package com.blood.blooddonor.controller;

import com.blood.blooddonor.model.Donor;
import com.blood.blooddonor.service.DonorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donor")
@CrossOrigin(origins = "http://localhost:5173")
public class DonorController {

    private final DonorService donorService;

    public DonorController(DonorService donorService) {
        this.donorService = donorService;
    }

    // Get all donors
    @GetMapping("/all")
    public List<Donor> getAllDonors() {
        return donorService.getAllDonors();
    }

    // Filter donors by blood group
    @GetMapping("/filter")
    public List<Donor> filterByBlood(@RequestParam String bloodType) {
        return donorService.getDonorsByBloodType(bloodType);
    }

    // Donor login
    @PostMapping("/login")
    public Donor login(@RequestParam String username,
                       @RequestParam String password) {
        return donorService.login(username, password);
    }
}