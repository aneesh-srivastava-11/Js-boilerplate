import * as usersService from './service.js';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendSuccess } from '../../utils/response.js';
import { getPaginationOptions, formatPaginationMeta } from '../../utils/pagination.js';

export const getUsers = catchAsync(async (req, res) => {
    const filter = {
        ...(req.query.role && { role: req.query.role }),
    };

    const options = getPaginationOptions(req.query);

    const { users, total } = await usersService.queryUsers(filter, options);
    const meta = formatPaginationMeta(total, options.page, options.limit);

    sendSuccess(res, 200, 'Users retrieved successfully', users, meta);
});

export const getUser = catchAsync(async (req, res) => {
    const user = await usersService.getUserById(req.params.userId);
    sendSuccess(res, 200, 'User retrieved successfully', user);
});
