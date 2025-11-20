import users from './users.json';
import roles from './role.json';

export const getValidUsers = () => {
    const usersWithRoles = users
        .map(user => {
            const role = roles.find(r => r.id === user.roleId);
            return {
                ...user,
                roleName: role ? role.nom : null,
                roleAbrege: role ? role.abrege : null
            };
        })
        .filter(user => user.roleId !== null && user.id !== 1 && user.id !== 2);

    const uniqueUsersByRole = [];
    const seenRoles = new Set();

    for (const user of usersWithRoles) {
        if (user.roleAbrege && !seenRoles.has(user.roleAbrege)) {
            uniqueUsersByRole.push(user);
            seenRoles.add(user.roleAbrege);
        }
    }

    return uniqueUsersByRole;
};