export interface CreateEntitlementModel {
    Code: string;
    Name: string;
    Description: string;
    Category: string;
    Metadata?: string;
}
export interface UpdateEntitlementModel {
    EntitlementId: string;
    Name: string;
    Code: string;
    Description: string;
    Category: string;
    Metadata: string;
}
export interface DeleteEntitlementModel {
    EntitlementId: string;
}
export interface CreatePlanModel {
    Code: string;
    Name: string;
    Description: string;
    Scope: string;
    Type: string;
}
export interface UpdatePlanModel {
    PlanId: string;
    Name: string;
    Code: string;
    Description: string;
    Scope: string;
    Type: string;
}
export interface DeletePlanModel {
    PlanId: string;
}
export interface GetPlanEntitlementsByPlanIdModel {
    PlanId: string;
}
export interface CreatePlanEntitlementsModel {
    PlanId: string;
    EntitlementId: string;
    Value: string;
}
export interface UpdatePlanEntitlementsModel {
    PlanEntitlementId: string;
    PlanId: string;
    EntitlementId: string;
    Value: string;
}
export interface DeletePlanEntitlementsModel {
    PlanEntitlementId: string;
}
