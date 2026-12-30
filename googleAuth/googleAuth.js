const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

// Testing ke liye temporary storage (server restart par data ud jayega)
const users = new Map();

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.CALLBACK_URL,
},

    function (accessToken, refreshToken, profile, cb) {
        let user = users.get(profile.id); // profile.id

        if (!user) {
            user = { googleId: profile.id, name: profile.displayName, email: profile.emails?.[0]?.value };
            users.set(profile.id, user); // profile.id
        }
        
        console.log('user:', user);
        console.log('profile:', profile);

        return cb(null, user);
    }
));



// Login time: Store user ID in session (cookie)
passport.serializeUser((user, cb) => cb(null, user.googleId));

// Every wrong request : us ID se poora user wapas nikalo
passport.deserializeUser((id, cb) => cb(null, users.get(id) || false));

module.exports = passport;