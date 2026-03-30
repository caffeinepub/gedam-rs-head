import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface HeadshotConfig {
    name: string;
    description: string;
    downloadUrl: string;
    version: string;
    fileSizeKB: bigint;
    downloadCount: bigint;
    releaseDate: string;
}
export interface backendInterface {
    getConfigsSortedByDownloads(): Promise<Array<HeadshotConfig>>;
    getConfigsSortedByName(): Promise<Array<HeadshotConfig>>;
    getConfigsSortedBySize(): Promise<Array<HeadshotConfig>>;
    getHeadshotConfig(id: string): Promise<HeadshotConfig>;
    incrementDownloadCount(id: string): Promise<void>;
}
