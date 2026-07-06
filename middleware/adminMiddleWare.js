const adminMiddleWare = (req, res, next) => {
    try{
        const role = req.user.role;
        if(role !== 'admin'){
            return res.status(403).json({message: "Forbidden"});
        }
        next()
    } catch(err){
        next(err)
    }
};

export default adminMiddleWare;