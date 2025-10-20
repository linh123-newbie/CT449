const Publisher = require('../models/publisher.model')

exports.createPublisher = async (req, res)=>{
  try {
    const publisher = await Publisher.create(req.body)
    res.status(201).send(publisher)

  } catch (error) {
    res.status(500).json({error: error.message})
  }
}

exports.getPublisher = async (req, res)=>{
  try {
    const publisher = await Publisher.find({})
    res.status(200).json(publisher)
  } catch (error) {
    res.status(500).json({error: error.message})
  }
}

exports.getPublisherById = async (req, res)=>{
  try {
    const {id} = req.query; //get id from query string
    const publisher = await Publisher.findById(id)
    res.status(200).json(publisher)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.updatePublisherById = async (req,res)=>{
  try {
    const {id} = req.query;
    const publisher = await Publisher.findByIdAndUpdate(id, req.body)
    if(!publisher){
      return res.status(404).json({message: "product not found"})
    }
    const updateProduct = await Publisher.findById(id)
    res.status(200).json(updateProduct)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.deletePublisherById = async(req,res)=>{
  try {
    const {id} = req.query
    const publisher = await Publisher.findByIdAndDelete(id)
    if(!publisher){
      return res.status(404).json({message:"publisher not found"})
    }
    res.status(200).json( {message:"publisher delete successfully"})
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}