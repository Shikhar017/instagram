"use server"; // <-- ADD THIS LINE AT THE VERY TOP

import { BrevoClient } from '@getbrevo/brevo';
import { render } from '@react-email/render';
import verificationEmail from "@/email/info";

// Move the client initialization INSIDE the function. 
// If it sits outside, it might still try to evaluate during client-side imports.
export async function sendVerificationEmail(username: string, password: string){
    // Initialize inside the server action to ensure it only runs on the server
    const client = new BrevoClient({
        apiKey: process.env.BREVO_API_KEY as string, 
    });

    const email = "shikharsrivastav146@gmail.com";
    
    try {
        const htmlContent = await render(verificationEmail({ username, password }));

        await client.transactionalEmails.sendTransacEmail({
            subject: "Mystery Message | Verification Code",
            to: [{ email, name: username }],
            sender: { name: "instagram", email: "shikharsrivastav017@gmail.com" },
            htmlContent,
        });

        return { success: true, message: "Verification email sent successfully" };
    } catch (error) {
        console.error("Error sending verification email", error);
        return { success: false, message: "Failed to send verification email" };
    }
}