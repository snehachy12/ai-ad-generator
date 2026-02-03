export interface UploadZoneProps {
    label: string;
    file: File | null;
    onClear:()=> void;
    onChange: (e: React.ChangeEvent<HTMLInputElement>)=> void;

}
export interface User {
    id?: string;
    name?: string;
    email?: string;
}

export interface Projects{
    id: string;
    name?: string;
    userId?: string;
    user?: User;
    productName : string;
    productDescription : string;
    aspectRatio : string;
    userPrompt?: string;
    targetLength?: number;
    generateImage?: string;
    generateVideo?: string;
    isGenerating?: boolean;
    isPublished?: boolean;
    error?: string;
    createdAt: Date| string;
    updatedAt?: Date| string;
    uploaddedImages: string[];

}