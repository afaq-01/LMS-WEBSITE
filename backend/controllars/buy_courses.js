import buy_course_model from "../models/buy_course_model.js";

export const add_buyed_course = async (req, res) => {
    try {
        const { _id,name, image, duration, price, videoUrl, notes } = req.body;
        const chechking= await buy_course_model.find({name})
       const mapping= chechking.some((item)=> item.name === name);

        if (mapping) {
            res.send("YOU ARE ALREADY ENROLLED")
        
        }
        else{
        const inserting = await buy_course_model({ _id,name, image, duration, price, videoUrl, notes });
        inserting.save();
        res.send('sucess')
        }
    } catch (error) {
        console.log(error)
        res.send(error.message);

    }


}

export const buyed_course_data = async (req, res) => {

    const finding = await buy_course_model.find();
    res.send(finding);

}