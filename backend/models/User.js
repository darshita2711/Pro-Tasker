// Import mongoose to create the User schema
import mongoose from "mongoose";

// Import bcrypt to hash passwords
import bcrypt from "bcryptjs";

// Create User schema
const userSchema = new mongoose.Schema(
  {
    // User's full name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // User's email address
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // User's hashed password
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
  },
  {
    // Automatically add createdAt and updatedAt
    timestamps: true,
  }
);

// Hash password before saving a new user
// Also hash it if the password is changed later
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

// Compare entered password with the stored hashed password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export User model
const User = mongoose.model("User", userSchema);

export default User;