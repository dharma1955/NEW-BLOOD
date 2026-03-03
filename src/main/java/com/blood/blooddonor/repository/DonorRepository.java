package com.blood.blooddonor.repository;

import com.blood.blooddonor.model.Donor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DonorRepository extends JpaRepository<Donor, Long> {

    List<Donor> findByBloodType(String bloodType);

    Donor findByUsername(String username);
}