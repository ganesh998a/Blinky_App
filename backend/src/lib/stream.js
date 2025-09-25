import {StreamChat} from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_SECRET_KEY;

if (!apiKey || !apiSecret) {
  console.error("Stream API key and secret must be set in environment variables");
}

// Initialize Stream client used for chat functionalities
const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
    try {
        await streamClient.upsertUsers([userData]); //upsertUser creates or updates a user
        return userData;
    }
    catch(error) {
        console.error("Error upserting Stream user:", error);
    } 
}

export const generateStreamToken = (userId) => {
    try {
        //ensure  userId is a string 
        const userIdStr = userId.toString();
        return streamClient.createToken(userIdStr)
    } catch (error) {
        console.error("Error generating Stream token:", error);
    }
}