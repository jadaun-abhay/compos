export interface AccordionItemType {
    id: number;
    title: string;
    description: string;
}

export interface colorGeneratorI {
    convention: "hex" | "rgb";
    color?: string;
}
