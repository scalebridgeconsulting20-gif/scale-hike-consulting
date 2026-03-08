import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface T {
    name: string;
    email: string;
    serviceInterest: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface backendInterface {
    getAllContactFormSubmissions(): Promise<Array<T>>;
    getSubmissionCount(): Promise<bigint>;
    submitContactForm(name: string, phone: string, email: string, message: string, serviceInterest: string): Promise<void>;
}
