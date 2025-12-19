import jwt, { decode } from "jsonwebtoken";
export const authMiddleWare = async (req, res, next) => {
  const { token } = req.headers;
  if (!token) {
    res.json({
      success: false,
      message: "Unauthorized credentials please login again",
    });
  }
  try {
    const decode_token = jwt.verify(token, process.env.JWT_TOKEN);
    req.body.userId = decode_token.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};
