
import express, { Application, Request, Response } from "express";
import usersRouter from "./routes/users.routes";
import listingsRouter from "./routes/listings.routes"; // adjust path if needed


const app: Application = express();

// Middleware (optional but common)
app.use(express.json()); // to parse JSON bodies

// Use the routers
app.use("/users", usersRouter);
app.use("/listings", listingsRouter);

// Basic route (test)
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// ✅ Catch-all 404 handler (must be LAST)
app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: "Route not found",
   });
  }); 
    
// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});