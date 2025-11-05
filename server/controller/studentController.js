import student from "../model/studentModel.js"

export const create = async(req, res) => {
    try {
        
        const studentData = new student(req.body)

        if(!studentData){
            return res.status(404).json({msg: "Student Data not found"})
        }

        const savedData = await studentData.save()
        res.status(200).json({msg: "Student created successfully", data: savedData})

    } catch (error) {
        res.status(500).json({error: error})
    }
}

export const getAll = async(req, res) => {
    try {

        const studentData = await student.find()

        if(!studentData){
            return res.status(404).json({msg : "Student data not find"})
        }

        res.status(200).json(studentData)
        
    } catch (error) {
        res.status(500).json({error: error})
    }
}

export const getOne = async(req, res) => {
    try {
        const id = req.params.id;

        const studentExit = await student.findById(id);

        if(!studentExit){
            return res.status(404).json({msg: "Student not found"})
        }

        res.status(200).json(studentExit)

    } catch (error) {
        res.status(500).json({error: error})
    }
}

export const update = async(req, res) => {
    try {
        const id = req.params.id

        const studentExit = await student.findById(id)

        if(!studentExit){
            return res.status(404).json({msg: "Student not found"})
        }

        const updateData = await student.findByIdAndUpdate(id, req.body, {new : true})

        res.status(200).json({msg: "Updated successfully", data: updateData})

    } catch (error) {
        res.status(500).json({error: error})
    }
}

export const deleteStudent = async(req, res) => {
    try {
        const id = req.params.id

        const studentExist = await student.findById(id)

        if(!studentExist){
            return res.status(404).json({msg: "Student not found"})
        }

        await student.findByIdAndDelete(id)

        res.status(200).json({msg :"This Student deleted Successfully"})

    } catch (error) {
        res.status(500).json({error: error})
    }
}