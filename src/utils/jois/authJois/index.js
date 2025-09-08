import Joi from "joi";

export const signUpApiJoi = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
})

export const loginApiJoi = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  })