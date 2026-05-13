export interface UserData {
    Id: string;
    Name: string;
    Email: string;
}
export interface WorkspaceEntitlement {
    Id: string;
    Name: string;
    Code: string;
    Description?: string;
    Category: string;
    Metadata?: string;
    CreatedBy: string;
    CreatedOn: string;
    LastUpdatedBy?: string;
    LastUpdatedOn?: string;
}
export interface WorkspacePlan {
    Id: string;
    Name: string;
    Code: string;
    Description?: string;
    Scope: string;
    Type: string;
    CreatedBy: string;
    CreatedOn: string;
    LastUpdatedBy?: string;
    LastUpdatedOn?: string;
}
export interface WorkspacePlanEntitlement {
    Id: string;
    PlanId: string;
    EntitlementId: string;
    Value: string;
    EntitlementName?: string;
    EntitlementCode: string;
    CreatedBy: string;
    CreatedOn: string;
    LastUpdatedBy?: string;
    LastUpdatedOn?: string;
}
