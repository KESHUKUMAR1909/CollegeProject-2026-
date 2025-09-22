const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000); // ensures 6 digits
};
module.exports = generateOTP;