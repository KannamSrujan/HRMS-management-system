package com.example.ems.service;

import com.example.ems.entity.Employee;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository repository;

    @Autowired
    private EmailService emailService;
    // CREATE

    public Employee saveEmployee(Employee employee) {


        Employee saved = repository.save(employee);


        emailService.sendWelcomeEmail(
                "chandramahesh93900@gmail.com",  // 👈 your email
                saved.getName()            // ✅ FIXED
        );

        return saved;
    }

    // READ (ALL)
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    // READ (BY ID)
    public Employee getEmployeeById(Long id) {
        Optional<Employee> emp = repository.findById(id);
        return emp.orElse(null);
    }

    // UPDATE
    public Employee updateEmployee(Long id, Employee employee) {
        Employee existing = repository.findById(id).orElse(null);
        if (existing != null) {
            existing.setName(employee.getName());
            existing.setEmail(employee.getEmail());
            existing.setPhone(employee.getPhone());
            existing.setDepartment(employee.getDepartment());
            existing.setRole(employee.getRole());
            existing.setAddress(employee.getAddress());
            existing.setSalary(employee.getSalary());
            existing.setGender(employee.getGender());
            existing.setJoiningDate(employee.getJoiningDate());
            existing.setStatus(employee.getStatus());

            return repository.save(existing);
        }
        return null;
    }

    // DELETE
    public void deleteEmployee(Long id) {
        repository.deleteById(id);
    }
}