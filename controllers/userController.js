import { userService } from "../services/userService.js";

export const userController = {
    index: async (req, res) => {
        try {
            const users = await userService.getUsers();
            res.render("index", { 
                title: "User List",
                users: users || []
            });
        } catch (error) {
            console.error("Error fetching users:", error);
            res.render("index", { 
                title: "User List",
                users: [],
                error: "Failed to load users"
            });
        }
    },

    createForm: (req, res) => {
        res.render("form", { title: "Create User" });
    },

    create: async (req, res) => {
        try {
            const { name, email } = req.body;
            
            if (!name || !email) {
                return res.render("form", { 
                    title: "Create User",
                    error: "Name and email are required",
                    formData: { name, email }
                });
            }
            
            const newUser = await userService.createUser({ name, email });
            
            res.render("success", { 
                title: "User Created", 
                name: newUser.name 
            });
        } catch (error) {
            console.error("Error creating user:", error);
            res.render("form", { 
                title: "Create User",
                error: error.message || "Failed to create user",
                formData: req.body
            });
        }
    }
};