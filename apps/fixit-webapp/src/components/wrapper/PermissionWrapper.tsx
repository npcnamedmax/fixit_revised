//control whether a component is rendered based on role

import React from "react";
import { getCurrentUser } from "@/lib/auth"
import { Roles } from "@/lib/permissions"
import { ArrayOrSingle } from "@/lib/type-helpers"



export interface PDivType {
    allowFor: ArrayOrSingle<Roles>,
    render: () => React.ReactNode,
    renderIfNotAllowed?: () => React.ReactNode
}

export default async function PDiv({allowFor, render, renderIfNotAllowed}: PDivType) {
    const role = await getCurrentUser();
    const isAllowed = (Array.isArray(allowFor)) ? allowFor.includes(role) : allowFor === role;
    return isAllowed ? render() : (renderIfNotAllowed !== undefined) ? renderIfNotAllowed() : null;
}