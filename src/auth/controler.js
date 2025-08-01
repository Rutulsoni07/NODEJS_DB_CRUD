const Users = require("../Users/models")

const register = async (req, res) => {
  try {
    const { username, password,  email } = req.body;
    await Users.create({ username, password, email });
    return res.status(201).json({ msg: "User Registered" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Internal server Error",
      error: error,
    });
  }
};

const login = (req,res)=>{
    try {
        return res.json({msg:"login successfully"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg:"Internal Server Error"
        
        })
        
    }
}

const logout = (req, res) => {
  try {
    return res.json({ msg: "logout successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Internal Server Error",
    });
  }
};

module.exports= {register,login,logout}