export interface VirtualizedTableHeaderType {
    title: string;
    accessor: string
}


export interface VirtualizedTablePropsType {
    headers: VirtualizedTableHeaderType[],
    data: any[]
}