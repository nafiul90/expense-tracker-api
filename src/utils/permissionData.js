const PERMISSIONS = require("./permissionString.js");

const PERMISSION_DATA = {
	CREATE_USER: {
		moduleName: "User",
		permissionNumber: 0,
		permissionName: PERMISSIONS.CREATE_USER,
	},
	READ_SINGLE_USER: {
		moduleName: "User",
		permissionNumber: 1,
		permissionName: PERMISSIONS.READ_SINGLE_USER,
	},
	READ_USERS: {
		moduleName: "User",
		permissionNumber: 2,
		permissionName: PERMISSIONS.READ_USERS,
	},
	UPDATE_USER: {
		moduleName: "User",
		permissionNumber: 3,
		permissionName: PERMISSIONS.UPDATE_USER,
	},
	DELETE_USER: {
		moduleName: "User",
		permissionNumber: 4,
		permissionName: PERMISSIONS.DELETE_USER,
	},
	DISABLE_USERS: {
		moduleName: "User",
		permissionNumber: 5,
		permissionName: PERMISSIONS.DISABLE_USERS,
	},

	READ_PROFILE: {
		moduleName: "User",
		permissionNumber: 6,
		permissionName: PERMISSIONS.READ_PROFILE,
	},
	UPDATE_PROFILE: {
		moduleName: "User",
		permissionNumber: 7,
		permissionName: PERMISSIONS.UPDATE_PROFILE,
	},
	READ_LITE_PROFILE: {
		moduleName: "User",
		permissionNumber: 8,
		permissionName: PERMISSIONS.READ_LITE_PROFILE,
	},
	UPDATE_USERS_PASSWORD: {
		moduleName: "User",
		permissionNumber: 9,
		permissionName: PERMISSIONS.UPDATE_USERS_PASSWORD,
	},
	UPDATE_PASSWORD: {
		moduleName: "User",
		permissionNumber: 10,
		permissionName: PERMISSIONS.UPDATE_PASSWORD,
	},
	CREATE_ROLE: {
		moduleName: "Role",
		permissionNumber: 11,
		permissionName: PERMISSIONS.CREATE_ROLE,
	},
	UPDATE_ROLE: {
		moduleName: "Role",
		permissionNumber: 12,
		permissionName: PERMISSIONS.UPDATE_ROLE,
	},
	READ_ROLES: {
		moduleName: "Role",
		permissionNumber: 13,
		permissionName: PERMISSIONS.READ_ROLES,
	},
	READ_SINGLE_ROLE: {
		moduleName: "Role",
		permissionNumber: 14,
		permissionName: PERMISSIONS.READ_SINGLE_ROLE,
	},
	DELETE_ROLE: {
		moduleName: "Role",
		permissionNumber: 15,
		permissionName: PERMISSIONS.DELETE_ROLE,
	},
};

module.exports = PERMISSION_DATA;
