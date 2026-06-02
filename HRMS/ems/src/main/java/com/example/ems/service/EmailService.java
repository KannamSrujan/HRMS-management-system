package com.example.ems.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendWelcomeEmail(String toEmail, String name) {

        try {
            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo(toEmail); // 🔥 dynamic email
            message.setSubject("Welcome to Orchasp 🚀");

            message.setText(
                    "Hi " + name + ",\n\n" +
                            "Welcome to Orchasp!\n\n" +
                            "We are excited to have you onboard.\n\n" +
                            "Your account has been successfully created.\n\n" +
                            "Best Regards,\nOrchasp Team"
            );

            mailSender.send(message);

            System.out.println("Email sent to: " + toEmail);

        } catch (Exception e) {
            System.out.println("Email sending failed: " + e.getMessage());
        }
    }
}