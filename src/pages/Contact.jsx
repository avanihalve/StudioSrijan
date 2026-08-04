import { useState } from "react";
import emailjs from "emailjs-com";
import { Box, Typography, Container, TextField, Button } from "@mui/material";
import Swal from "sweetalert2";

export default function Contact() {
    const [form, setForm] = useState({ name: "", phone: "", message: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs
            .send(
                "service_y2y1shr",
                "template_3y8t8gh",
                {
                    user_name: form.name,
                    user_phone: form.phone,
                    message: form.message,
                    to_email: "studiosrijan@yahoo.com"
                },
                "8QH4FpNXE0MugxqMf"
            )
            .then(() => {
                Swal.fire({
                    title: "Success!",
                    text: "Enquiry sent successfully!",
                    icon: "success",
                    confirmButtonColor: "#000",
                });

                // optional: reset form
                setForm({ name: "", phone: "", message: "" });
            })
            .catch(() => {
                Swal.fire({
                    title: "Oops!",
                    text: "Failed to send enquiry",
                    icon: "error",
                    confirmButtonColor: "#000",
                });
            });
    };


    return (
        <Box sx={{ background: "#f7f5f2", minHeight: "100vh", overflowX: "hidden", }}>

            {/* HERO */}
            <Box
                sx={{
                    height: "40vh",
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Typography
                    variant="h3"
                    sx={{
                        color: "#fff",
                        fontWeight: 700,
                        background: "rgba(0,0,0,0.4)",
                        px: 4,
                        py: 1,
                        borderRadius: 2,
                    }}
                >
                    Contact Us
                </Typography>
            </Box>

            {/* FORM SECTION */}
            <Container sx={{
                py: { xs: 4, md: 8 },
                px: { xs: 2, md: 3 },
            }}>
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "1fr",
                            md: "1fr 1fr",
                        },
                        gap: {xs: 4, md: 6 },
                alignItems: "center",
                    }}
                >

                {/* LEFT SIDE - CONTACT INFO */}
                <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
                    <Typography
                        variant="h4"
                        fontWeight={700}
                        mb={2}
                        sx={{ fontSize: { xs: "24px", md: "32px" } }}
                    >
                        Get in Touch
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mb={4}
                        sx={{ fontSize: { xs: "14px", md: "16px" } }}
                    >
                        We'd love to hear from you. Reach out to us directly or send us a message.
                    </Typography>

                    <Typography variant="h6" fontWeight={600}>
                        📞 Call Us
                    </Typography>
                    <Typography color="text.secondary" mb={3}>
                        <a href="tel:+9340220384" style={{ textDecoration: "none", color: "inherit" }}>
                            +91 93402-20384
                        </a>
                    </Typography>
                    <Typography mb={3}>
                        <a
                            href="https://wa.me/9340220384?text=Hi%20I%20want%20to%20know%20about%20your%20design%20services"
                            target="_blank"
                            style={{
                                textDecoration: "none",
                                color: "#25D366",
                                fontWeight: 600,
                            }}
                        >
                            💬 Chat on WhatsApp
                        </a>
                    </Typography>


                    <Typography variant="h6" fontWeight={600}>
                        📍 Visit Us
                    </Typography>
                    <Typography color="text.secondary">
                        13, Pragati Nagar, Indore, Madhya Pradesh
                    </Typography>
                </Box>

                {/* RIGHT SIDE - FORM */}
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                        width: "100%",
                        background: "#fff",
                         p: { xs: 2.5, md: 5 },
                        borderRadius: 4,
                        boxShadow: "0 12px 24px rgba(0,0,0,0.08)",
                        boxSizing: "border-box",
                    }}
                >
                    <Typography
                        variant="h5"
                        fontWeight={700}
                        mb={3}
                        sx={{ textAlign: { xs: "center", md: "left" } }}
                    >
                        Enquiry Form
                    </Typography>

                    <TextField
                        fullWidth
                        label="Your Name"
                        name="name"
                        margin="normal"
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        fullWidth
                        label="Your Contact Number"
                        name="phone"
                        type="tel"
                        margin="normal"
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        fullWidth
                        label="Your Message"
                        name="message"
                        multiline
                        rows={4}
                        margin="normal"
                        onChange={handleChange}
                        required
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{
                            mt: 3,
                            background: "#1c1c1c",
                            "&:hover": { background: "#333" },
                            py: 1.5,
                            fontSize: { xs: "14px", md: "16px" },
                        }}
                    >
                        Send Enquiry
                    </Button>
                </Box>

        </Box>
            </Container >

        </Box >
    );
}
