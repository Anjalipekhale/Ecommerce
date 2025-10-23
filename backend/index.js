// // // const port = 4000;
// // // const express = require("express");
// // // const app = express();
// // // const mongoose = require("mongoose");
// // // const jwt = require("jsonwebtoken");
// // // const multer = require("multer")
// // // const path = require("multer");
// // // const cors = require("cors");

// // // app.use(express.json());
// // // app.use(cors());

// // // //Database Connection with mongobd
// // // mongoose.connect("mongodb+srv://anjalipekhale:test1234@cluster0.mx64lxi.mongodb.net/myecommerce")

// // // //API creation 

// // // app.get("/", (req,res)=>{
// // //     res.send("Express App is Runnig")
// // // })

// // // //Image Storage Engine

// // // const storage = multer.diskStorage({
// // //     destination: './upload/images',
// // //     filename: (req, file, cb) => {
// // //         return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
// // //     }
// // // })

// // // const upload = multer({storage:storage})

// // // //creating upload endpoint fro images

// // // app.use('/images',express.static('upload/images'))

// // // app.post("/upload", upload.single('product'),(req,res)=>{
// // //     res.json({
// // //         success:1,
// // //         image_url:'http://localhost:${port}/images/${req.file.filename}'
// // //     })
// // // })
// // // app.listen(port,(error)=>{
// // //     if (!error){
// // //         console.log("Server Running on Port" + port)
// // //     }
// // //     else{
// // //         console.log("Error : " + error)
// // //     }
// // // })










// // const port = 4000;
// // const express = require("express");
// // const app = express();
// // const mongoose = require("mongoose");
// // const jwt = require("jsonwebtoken");
// // const multer = require("multer");
// // const path = require("path"); // ← FIXED: Changed from "multer" to "path"
// // const cors = require("cors");

// // app.use(express.json());
// // app.use(cors());

// // // Database Connection with mongodb
// // mongoose.connect("mongodb+srv://anjalipekhale:test1234@cluster0.mx64lxi.mongodb.net/myecommerce")

// // // API creation 
// // app.get("/", (req,res)=>{
// //     res.send("Express App is Running")
// // })

// // // Image Storage Engine
// // const storage = multer.diskStorage({
// //     destination: './upload/images',
// //     filename: (req, file, cb) => {
// //         return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
// //     }
// // })

// // const upload = multer({storage:storage})

// // // Creating upload endpoint for images
// // app.use('/images', express.static('upload/images'))

// // app.post("/upload", upload.single('product'), (req,res)=>{
// //     res.json({
// //         success: 1,
// //         image_url: `http://localhost:${port}/images/${req.file.filename}` // ← FIXED: Using backticks
// //     })
// // })

// // app.listen(port, (error)=>{
// //     if (!error){
// //         console.log("Server Running on Port " + port)
// //     }
// //     else{
// //         console.log("Error : " + error)
// //     }
// // })












// const port = 4000;
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const jwt = require("jsonwebtoken");
// const multer = require("multer");
// const path = require("path");
// const cors = require("cors");
// const fs = require("fs");

// app.use(express.json());
// app.use(cors());

// // Database Connection with mongodb
// mongoose.connect("mongodb+srv://anjalipekhale:test1234@cluster0.mx64lxi.mongodb.net/myecommerce")
// .then(() => console.log("MongoDB Connected Successfully"))
// .catch(err => console.log("MongoDB Connection Error: ", err));

// // API creation 
// app.get("/", (req,res)=>{
//     res.send("Express App is Running")
// })

// // Create upload directory if it doesn't exist
// const uploadDir = './upload/images';
// if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//     console.log("Upload directory created");
// }

// // Image Storage Engine with better configuration
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, uploadDir);
//     },
//     filename: (req, file, cb) => {
//         const uniqueName = `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`;
//         cb(null, uniqueName);
//     }
// })

// // Configure multer with limits and file filter
// const upload = multer({
//     storage: storage,
//     limits: {
//         fileSize: 10 * 1024 * 1024, // 10MB limit
//     },
//     fileFilter: (req, file, cb) => {
//         // Accept images only
//         if (file.mimetype.startsWith('image/')) {
//             cb(null, true);
//         } else {
//             cb(new Error('Only image files are allowed!'), false);
//         }
//     }
// })

// // Creating upload endpoint for images
// app.use('/images', express.static('upload/images'))

// // Upload endpoint with comprehensive error handling
// app.post("/upload", (req, res, next) => {
//     upload.single('product')(req, res, function(err) {
//         if (err) {
//             console.log("Upload Error:", err);
            
//             if (err instanceof multer.MulterError) {
//                 // Multer-specific errors
//                 if (err.code === 'LIMIT_FILE_SIZE') {
//                     return res.status(400).json({
//                         success: 0,
//                         message: 'File too large. Maximum size is 10MB.'
//                     });
//                 }
//             }
            
//             return res.status(400).json({
//                 success: 0,
//                 message: err.message || 'Upload failed'
//             });
//         }
        
//         // Check if file was uploaded
//         if (!req.file) {
//             return res.status(400).json({
//                 success: 0,
//                 message: 'No file uploaded or field name incorrect. Use "product" as field name.'
//             });
//         }
        
//         console.log("File uploaded successfully:", req.file);
        
//         res.json({
//             success: 1,
//             image_url: `http://localhost:${port}/images/${req.file.filename}`
//         });
//     });
// });

// // Global error handler
// app.use((error, req, res, next) => {
//     console.error("Global Error Handler:", error);
//     res.status(500).json({
//         success: 0,
//         message: 'Internal Server Error'
//     });
// });

// app.listen(port, (error)=>{
//     if (!error){
//         console.log("Server Running on Port " + port);
//     }
//     else{
//         console.log("Error : " + error);
//     }
// });














const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const fs = require("fs");

// Middleware
app.use(express.json());
app.use(cors());

// Simple MongoDB connection without complex options
mongoose.connect("mongodb+srv://anjalipekhale:test1234@cluster0.mx64lxi.mongodb.net/myecommerce")
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ MongoDB Connection Error: ", err.message));

// Basic route
app.get("/", (req, res) => {
    res.send("Express App is Running");
});

// Ensure upload directory exists
const uploadDir = path.join(__dirname, 'upload/images');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log("📁 Upload directory created:", uploadDir);
}

// Simplified Multer configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // Simple filename without special characters
        const ext = path.extname(file.originalname);
        const name = Date.now() + ext;
        cb(null, name);
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

// Serve static files
app.use('/images', express.static(uploadDir));

// Upload endpoint with detailed logging
app.post("/upload", upload.single('product'), (req, res) => {
    console.log("📤 Upload request received");
    console.log("📁 Request body:", req.body);
    console.log("📄 Request file:", req.file);
    
    try {
        if (!req.file) {
            console.log("❌ No file received");
            return res.status(400).json({
                success: 0,
                message: "No file uploaded. Make sure the form field name is 'product'."
            });
        }

        console.log("✅ File uploaded successfully:", req.file.filename);
        
        res.json({
            success: 1,
            image_url: `http://localhost:${port}/images/${req.file.filename}`
        });
        
    } catch (error) {
        console.log("❌ Upload error:", error);
        res.status(500).json({
            success: 0,
            message: "Server error during upload"
        });
    }
});

// Global error handler
app.use((error, req, res, next) => {
    console.error("🔥 Global Error:", error);
    res.status(500).json({
        success: 0,
        message: "Internal Server Error: " + error.message
    });
});

// Start server
app.listen(port, (error) => {
    if (!error) {
        console.log(`🚀 Server Running on Port ${port}`);
        console.log(`📝 Upload endpoint: http://localhost:${port}/upload`);
    } else {
        console.log("❌ Server Error: " + error);
    }
});