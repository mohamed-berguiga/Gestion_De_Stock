const User = require('../model/user.model');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');

const changePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const email = req.body.email; // Assuming you're sending the user's ID in the request body
        const filename = req.file.filename;
        const profilePicture = `/public/ProfilePic/${filename}`;

        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.profilePicture) {
            const oldProfilePicturePath = path.join(process.cwd(), user.profilePicture); // Absolute path of the old picture

            // Check if the old file exists and delete it
            if (fs.existsSync(oldProfilePicturePath)) {
                fs.unlinkSync(oldProfilePicturePath); // Delete the file
            }
        }

        // Update the user's profile picture in the database
        const updatedUser = await User.findOneAndUpdate(
            { email: email },
            { profilePicture: profilePicture },
            { new: true } // Return the updated user
        );
        const { password: password, ...rest } = updatedUser._doc;
        const token = jwt.sign(rest, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({ message: 'File uploaded successfully', token: token, profilePicture: profilePicture });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while updating the profile picture' });
    }
}

const changeOtherData = async (req, res) => {
  try {
    const { currentEmail, firstName, lastName, numTel, email } = req.body;

    if (!currentEmail) {
      return res.status(400).json({ message: 'Email actuel requis pour mettre à jour' });
    }

    // construire dynamiquement l'objet update
    const updateFields = {};
    if (firstName) updateFields.firstName = firstName;
    if (lastName) updateFields.lastName = lastName;
    if (numTel) updateFields.numTel = numTel;
    if (email) updateFields.email = email; // permet de modifier l’email

    const updatedUser = await User.findOneAndUpdate(
      { email: currentEmail }, // on cherche avec l'email actuel
      { $set: updateFields },  // on modifie uniquement les champs présents
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({
      message: 'Utilisateur mis à jour avec succès',
      updatedUser,
    });
  } catch (error) {
    console.error('Erreur update:', error);
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await User.find({}, 'firstName lastName email numTel'); // selects only the fields you specified
    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const addUser = async (req, res) => {
  try {
    const { firstName, lastName, email, numTel, password, profilePicture } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Cet utilisateur existe déjà (email dupliqué)" });
    }

    const newUser = new User({
      firstName,
      lastName,
      email,
      numTel,
      password,         // facultatif si tu veux gérer l’auth plus tard
      profilePicture,   // facultatif
    });

    await newUser.save();

    res.status(201).json({ message: "Utilisateur ajouté avec succès", user: newUser });
  } catch (error) {
    console.error("Erreur lors de l’ajout de l’utilisateur:", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
};
// Supprimer un utilisateur
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({ message: "Utilisateur supprimé avec succès", deletedUser });
  } catch (error) {
    console.error("Erreur suppression utilisateur:", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
};




module.exports = {
    changePicture,
    changeOtherData,
    getUser,
    addUser,
    deleteUser,
    
};



