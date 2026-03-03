package com.blood.blooddonor.controller;

import com.blood.blooddonor.model.Doctor;
import com.blood.blooddonor.service.DoctorService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/doctor")
@CrossOrigin(origins = "http://localhost:5173")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    // Doctor login
    @PostMapping("/login")
    public Doctor login(@RequestParam String username,
                        @RequestParam String password) {
        return doctorService.login(username, password);
    }
}