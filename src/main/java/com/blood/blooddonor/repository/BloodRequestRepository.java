package com.blood.blooddonor.repository;

import com.blood.blooddonor.model.BloodRequest;
import com.blood.blooddonor.model.Donor;
import com.blood.blooddonor.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {

    List<BloodRequest> findByDoctor(Doctor doctor);

    List<BloodRequest> findByDonor(Donor donor);
}