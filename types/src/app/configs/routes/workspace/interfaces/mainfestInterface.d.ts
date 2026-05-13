export interface Manifest {
    Name: string;
    Version: string;
    Code: string;
    AssemblyName: string;
    MainFile: string;
    IsProtected: boolean;
    Info: ManifestInfo;
    RemoteModule: RemoteModule;
    Services: any[];
    Dependencies: ManifestDependencies;
    Filters: any[];
    Rules: any | null;
    Initialization: Record<string, any>;
    Routes: ManifestRoute[];
    Actions: ManifestAction[];
    Extensions: ManifestExtension[];
}
export interface ManifestInfo {
    Slug: string;
    Label: string;
    I18n: string;
    Icon: string;
    Code: string;
    InstalledBy: string;
    Media: any | null;
    Locked: boolean;
    Tags: string;
    Type: string;
}
export interface RemoteModule {
    RemoteName: string;
}
export interface ManifestDependencies {
    Mandatory: {
        Plugins: string[];
        Providers: string[];
    };
    Optional: {
        Plugins: string[];
        Providers: string[];
    };
}
export interface ManifestRoute {
    path: string;
    cluster: string;
}
export interface ManifestAction {
    Name: string;
    MainFile: string;
    Function: string;
    Authorization: ManifestAuthorization;
}
export interface ManifestAuthorization {
    ResourceType: string;
    ResourceName: string;
    Action: string;
}
export interface ManifestExtension {
    Name: string;
    ExtensionType: string;
    TargetAction: string;
    ExecutionPhase: string;
    MainFile: string;
    Action: string;
}
