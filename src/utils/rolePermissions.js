export const ROLES = {
    ADMIN: "admin",
    LIBRARIAN: "librarian",
    MEMBER: "member",
};

// Roles allowed to manage members and staff
export const MANAGE_ROLES = [ROLES.ADMIN, ROLES.LIBRARIAN];