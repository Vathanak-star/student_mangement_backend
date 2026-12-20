const { validationResult } = require('express-validator')
const db = require('../models')
const jwt = require('jsonwebtoken')
const { hashing, hashValidation } = require('../middleware/hashing')
require('dotenv').config()

const User = db.User;
const saltRound = 10;

exports.validateToken = async (req,res) => {
    return res.status(201).json({
        status: 'success',
        msg: 'token Validated'
    })
}

exports.user = async (req,res) => {
        try {
            const user = await User.findAll({
                attributes: {exclude: ['password']}
            });
    
            return res.status(201).json({
                status: 'success',
                data: user
            })
        } catch (error) {
            console.error(error.message);
            return res.status(500).json({
                status: 'error',
                msg: 'Internal server error.',
                errors: error.message,
            });
        }
}

exports.updateUser = async (req,res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: 'error',
            msg: 'Validation error',
            errors: errors.array()
        });
    }

    const { id } = req.params;
    const { username, email, password } = req.body;

    if (username === undefined && email === undefined && password === undefined) {
        return res.status(400).json({
            status: 'error',
            msg: 'At least one of username, email, or password is required.'
        });
    }

    if (String(req.user.id) !== id) {
        return res.status(403).json({
            status: 'error',
            msg: 'You can only update your own account.'
        });
    }

    try {
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                status: 'error',
                msg: 'User not found.'
            });
        }

        if (email !== undefined) {
            const existingUser = await User.findOne({ where: { email } });
            if (existingUser && existingUser.id !== user.id) {
                return res.status(409).json({
                    status: 'error',
                    msg: 'User with this email already exists.'
                });
            }
        }

        const updates = {};
        if (username !== undefined) updates.username = username;
        if (email !== undefined) updates.email = email;
        if (password !== undefined) updates.password = await hashing(password, saltRound);

        await user.update(updates);

        return res.status(200).json({
            status: 'success',
            msg: 'User updated successfully.',
            data: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 'error',
            msg: 'Internal server error.',
            errors: error.message,
        });
    }
}

exports.deleteUser = async (req,res) => {
    const { id } = req.params;

    if (String(req.user.id) !== id) {
        return res.status(403).json({
            status: 'error',
            msg: 'You can only delete your own account.'
        });
    }

    try {
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                status: 'error',
                msg: 'User not found.'
            });
        }

        await user.destroy();

        return res.status(200).json({
            status: 'success',
            msg: 'User deleted successfully.'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 'error',
            msg: 'Internal server error.',
            errors: error.message,
        });
    }
}

exports.register = async (req,res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            status: 'error',
            msg: 'Validation error',
            errors: errors.array()
        });
    }

    const {username,email,password} = req.body;

    try {
        const existingUser = await User.findOne({where: {email}})
        if(existingUser){
            return res.status(409).json({
                status: 'error',
                msg: 'User with this email already exists'
            })
        }

        const hashedPassword = await hashing(password,saltRound);

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        })

        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                email: user.email
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: process.env.JWT_EXPIRATION_TIME
            }
        )

        return res.status(201).json({
            status: 'success',
            msg: 'User created successfully',
            data: {
                id: user.id,
                name: user.username,
                email: user.email,
                token,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 'error',
            msg: 'Internal server error.',
            errors: error.message,
        });
    }
}

exports.login = async (req,res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            status: 'error',
            msg: 'Validation error',
            errors: errors.array()
        });
    }

    const {email,password} = req.body;

    try {
        const user = await User.findOne({where: {email: email}});

        if(!user){
            return res.status(401).json({
                status: 'error',
                msg: 'Email not found',
                errors: [{msg: "Invalid credentails"}]
            })
        }

        const hashPasswordValidation = await hashValidation(password,user.password)
        if(!hashPasswordValidation){
            return res.status(404).json({
                status: 'error',
                msg: 'Invalid credentials',
                errors: [{msg: "Invalid credentails"}]
            })
        }

        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                email: user.email
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: process.env.JWT_EXPIRATION_TIME
            }
        )

        return res.status(201).json({
            status: 'success',
            msg: 'User login successfully',
            data: {
                id: user.id,
                name: user.username,
                email: user.email,
                token,
            },
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 'error',
            msg: 'Internal server error.',
            errors: error.message,
        });
    }
}