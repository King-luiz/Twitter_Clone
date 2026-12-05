

export const signup = async ( req, res ) => {
try {
    const {fullName,username, email, password} = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
    }

    const existingUser = await User.findOne({username});
    if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
    }

    const existingEmail = await User.findOne({email});
    if (existingEmail) {
        return res.status(400).json({ error: "Email already exists" });
    }
    // Hash the password before saving to the database
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        fullName,
        username,
        email,
        password: hashedPassword,
    });

    if (newUser) {
        generateTokenAndSetCookie(newUser, res);
        await newUser.save();

        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            username: newUser.username,
            email: newUser.email,
            followers: newUser.followers,
            following: newUser.following,
            profileImg: newUser.profileImg,
            coverImg: newUser.coverImg,
        });
    }else {
        res.status(400).json({ error: "Invalid user data" });
    }
}catch (error) {
    console.error(`Error in signup controller: ${error.message}`);
    res.status(500).json({ error: "Internal Server Error" });
}
}


export const login = async ( req, res ) => {
res.json({
    data: "You hit the login endpoint",
});
}


export const logout = async ( req, res ) => {
res.json({
    data: "You hit the logout endpoint",
});
}