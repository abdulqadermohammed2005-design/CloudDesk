import { supabase } from "./supabase.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const signupLink = document.getElementById("signupLink");

let isSignup = false;

signupLink.addEventListener("click", (event) => {
    event.preventDefault();

    isSignup = !isSignup;

    document.querySelector(".login-card h1").textContent =
        isSignup ? "Create Account" : "Welcome Back!";

    document.querySelector(".subtitle").textContent =
        isSignup ? "Create your CloudDesk account" :
            "Login to manage your workspace";

    form.querySelector("button").textContent =
        isSignup ? "Sign Up" : "Login";

    signupLink.textContent =
        isSignup ? "Login" : "Create Account";

    document.querySelector(".signup-text").childNodes[0].textContent =
        isSignup ? "Already have an account? " :
            "Don't have an account? ";

    message.textContent = "";
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.style.color = "#2563eb";
    message.textContent = "Please wait...";

    try {
        if (isSignup) {
            const { data, error } = await supabase.auth.signUp({
                email,
                password
            });

            if (error) throw error;

            message.style.color = "green";
            message.textContent = data.session
                ? "Account created successfully!"
                : "Account created! Check your email to confirm.";
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            message.style.color = "green";
            message.textContent = "Login successful!";
            window.location.href = "dashboard.html";
        }
    } catch (error) {
        message.style.color = "red";
        message.textContent = error.message;
    }
});