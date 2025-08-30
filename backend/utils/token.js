import jwt from 'jsonwebtoken';
const genToken = async(userId) => {
    try{
        // generate token
        const token = await jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: "7d"});
        return token;
    }
    catch(error){
        console.log("Error while generating token", error);
    }
}
export default genToken;