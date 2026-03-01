import * as usersRepository from './repository.js';
import { ApiError } from '../../utils/ApiError.js';

export const queryUsers = async (filter, options) => {
    return usersRepository.findUsers(filter, options);
};

export const getUserById = async (userId) => {
    const user = await usersRepository.findUserById(userId);
    if (!user) {
        throw new ApiError(404, 'User not found');
    }
    return user;
};
