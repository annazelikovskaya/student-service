import mongoose, {version} from "mongoose";

const studentSchema = new mongoose.Schema({
        _id: {type: Number, required: true},
        name: {type: String, required: true},
        password: {type: String, required: true},
        scores: {
            type: Map,
            key: String,
            of: Number,
            default: {}
        }
    },
    {
        versionKey: false,
        toJSON: {
            virtuals: true,
            transform: (doc, ret, options) => {
                if (!options.deleteView) options.updateView ? delete ret.scores : delete ret.password;

                const ordered = {id: ret._id};
                delete ret._id;
                for (const key in ret) ordered[key] = ret[key];
                return ordered;
            }
        }
    }
)

const Student = mongoose.model("Student", studentSchema, 'college');
export default Student;
