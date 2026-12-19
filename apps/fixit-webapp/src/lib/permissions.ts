/*
role -> permissions
*/

/*
To create new role:
1. Add in Roles enum
2. Specify permissions in RolePermMap

To add new module:
1. Add in Modules enum
2. Define module actions by creating Action Enums
3. Map actions to modules in TModuleActionsMap
4. Specify permissions in RolePermMap
*/


import { ArrayOrSingle } from "./type-helpers";

//used in either component/routes to define access

export enum Roles {
    Admin,
    Coordinator,
    Citizen
}

export enum Modules {
    Report,
    Notification
}

export enum ReportActions {
    AddReports,
    ViewReports,
    ModifyReports
}

export enum NotificationActions {
    ViewNotifications,
    AddNotifications,
    ModifyNotifications
}

type TModuleActionsMap = {
    [Modules.Report]: typeof ReportActions;
    [Modules.Notification]: typeof NotificationActions;
};

type TGetActions<M extends Modules> = TModuleActionsMap[M][keyof TModuleActionsMap[M]] //gets action enum type for a module


type TPermission = ArrayOrSingle<{
    [K in (keyof TModuleActionsMap)]: {
        module: K,
        actions: ArrayOrSingle<TGetActions<K>>
    }
}[keyof TModuleActionsMap]>

type TRolePermMap = Array<{
    role: Roles,
    permission: TPermission
}>

export const RolePermMap: TRolePermMap = [
    {
        role: Roles.Admin,
        permission: [
            {
                module: Modules.Report,
                actions: [ReportActions.AddReports, ReportActions.ModifyReports, ReportActions.ViewReports]
            },
            {
                module: Modules.Notification,
                actions: [NotificationActions.AddNotifications, NotificationActions.ModifyNotifications, NotificationActions.ViewNotifications]
            }
        ]
    },
    {
        role: Roles.Coordinator,
        permission: [
            {
                module: Modules.Report,
                actions: [ReportActions.AddReports, ReportActions.ModifyReports, ReportActions.ViewReports]
            },
            {
                module: Modules.Notification,
                actions: [NotificationActions.ViewNotifications]
            }
        ]
    },
    {
        role: Roles.Citizen,
        permission: [
            {
                module: Modules.Report,
                actions: [ReportActions.AddReports, ReportActions.ModifyReports, ReportActions.ViewReports]
            },
            {
                module: Modules.Notification,
                actions: [NotificationActions.ViewNotifications]
            }
        ]
    }
]