const jwt = require('jsonwebtoken');


module.exports.generate_tokens = (user) => {
    return jwt.sign({ email: user.email, id: user._id }, process.env.JWT_Token);
};

module.exports.decodeToken = (token) => {
    return jwt.verify(token, process.env.JWT_Token);
}
