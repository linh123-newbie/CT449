const Kind = require('../models/kind.model');

exports.getKind = async (req, res)=>{
  try {
    const kind = await Kind.find({})
    res.status(200).json(kind)
  } catch (error) {
    res.status(500).json({error: error.message})
  }
}