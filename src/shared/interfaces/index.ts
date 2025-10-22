interface Tag {
    id: number;
    name: string;
}

export interface LifetimeItem {
    id: number;
    userName: string;
    lifetimeType: number;
    createdAt: string;
    comment: string;
    fieldName: string;
    oldFieldValue: string;
    newFieldValue: string;
}

export default interface IOneTask {
    id: number;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
    price: number;
    taskTypeId: number;
    taskTypeName: string;
    statusId: number;
    statusName: string;
    statusRgb: string;
    priorityId: number;
    priorityName: string;
    serviceId: number;
    serviceName: string;
    resolutionDatePlan: string;
    initiatorId: number;
    initiatorName: string;
    executorId: number;
    executorName: string;
    executorGroupId: number;
    executorGroupName: string;
    tags: Tag[];
    lifetimeItems: LifetimeItem[];
}

export interface IUpdateTask {
    id: number;
    name: string;
    description: string;
    comment?: string;
    price: number;
    taskTypeId: number;
    statusId: number;
    priorityId: number;
    serviceId: number;
    resolutionDatePlan: string;
    tags: number[];
    initiatorId: number;
    executorId: number;
    executorGroupId: number;
}

// export interface ICommentForm {
//     comment?: string;
// }

export interface IUser{
    id: number,
    name: string
}

export interface IStatus{
    id: number,
    name: string,
    rgb: string
}