import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AlertModel = runtime.Types.Result.DefaultSelection<Prisma.$AlertPayload>;
export type AggregateAlert = {
    _count: AlertCountAggregateOutputType | null;
    _avg: AlertAvgAggregateOutputType | null;
    _sum: AlertSumAggregateOutputType | null;
    _min: AlertMinAggregateOutputType | null;
    _max: AlertMaxAggregateOutputType | null;
};
export type AlertAvgAggregateOutputType = {
    id: number | null;
    parcelId: number | null;
};
export type AlertSumAggregateOutputType = {
    id: number | null;
    parcelId: number | null;
};
export type AlertMinAggregateOutputType = {
    id: number | null;
    type: string | null;
    title: string | null;
    description: string | null;
    severity: string | null;
    action: string | null;
    status: string | null;
    createdAt: Date | null;
    resolvedAt: Date | null;
    parcelId: number | null;
};
export type AlertMaxAggregateOutputType = {
    id: number | null;
    type: string | null;
    title: string | null;
    description: string | null;
    severity: string | null;
    action: string | null;
    status: string | null;
    createdAt: Date | null;
    resolvedAt: Date | null;
    parcelId: number | null;
};
export type AlertCountAggregateOutputType = {
    id: number;
    type: number;
    title: number;
    description: number;
    severity: number;
    action: number;
    status: number;
    createdAt: number;
    resolvedAt: number;
    parcelId: number;
    _all: number;
};
export type AlertAvgAggregateInputType = {
    id?: true;
    parcelId?: true;
};
export type AlertSumAggregateInputType = {
    id?: true;
    parcelId?: true;
};
export type AlertMinAggregateInputType = {
    id?: true;
    type?: true;
    title?: true;
    description?: true;
    severity?: true;
    action?: true;
    status?: true;
    createdAt?: true;
    resolvedAt?: true;
    parcelId?: true;
};
export type AlertMaxAggregateInputType = {
    id?: true;
    type?: true;
    title?: true;
    description?: true;
    severity?: true;
    action?: true;
    status?: true;
    createdAt?: true;
    resolvedAt?: true;
    parcelId?: true;
};
export type AlertCountAggregateInputType = {
    id?: true;
    type?: true;
    title?: true;
    description?: true;
    severity?: true;
    action?: true;
    status?: true;
    createdAt?: true;
    resolvedAt?: true;
    parcelId?: true;
    _all?: true;
};
export type AlertAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AlertWhereInput;
    orderBy?: Prisma.AlertOrderByWithRelationInput | Prisma.AlertOrderByWithRelationInput[];
    cursor?: Prisma.AlertWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AlertCountAggregateInputType;
    _avg?: AlertAvgAggregateInputType;
    _sum?: AlertSumAggregateInputType;
    _min?: AlertMinAggregateInputType;
    _max?: AlertMaxAggregateInputType;
};
export type GetAlertAggregateType<T extends AlertAggregateArgs> = {
    [P in keyof T & keyof AggregateAlert]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAlert[P]> : Prisma.GetScalarType<T[P], AggregateAlert[P]>;
};
export type AlertGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AlertWhereInput;
    orderBy?: Prisma.AlertOrderByWithAggregationInput | Prisma.AlertOrderByWithAggregationInput[];
    by: Prisma.AlertScalarFieldEnum[] | Prisma.AlertScalarFieldEnum;
    having?: Prisma.AlertScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AlertCountAggregateInputType | true;
    _avg?: AlertAvgAggregateInputType;
    _sum?: AlertSumAggregateInputType;
    _min?: AlertMinAggregateInputType;
    _max?: AlertMaxAggregateInputType;
};
export type AlertGroupByOutputType = {
    id: number;
    type: string;
    title: string;
    description: string;
    severity: string;
    action: string | null;
    status: string;
    createdAt: Date;
    resolvedAt: Date | null;
    parcelId: number;
    _count: AlertCountAggregateOutputType | null;
    _avg: AlertAvgAggregateOutputType | null;
    _sum: AlertSumAggregateOutputType | null;
    _min: AlertMinAggregateOutputType | null;
    _max: AlertMaxAggregateOutputType | null;
};
export type GetAlertGroupByPayload<T extends AlertGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AlertGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AlertGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AlertGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AlertGroupByOutputType[P]>;
}>>;
export type AlertWhereInput = {
    AND?: Prisma.AlertWhereInput | Prisma.AlertWhereInput[];
    OR?: Prisma.AlertWhereInput[];
    NOT?: Prisma.AlertWhereInput | Prisma.AlertWhereInput[];
    id?: Prisma.IntFilter<"Alert"> | number;
    type?: Prisma.StringFilter<"Alert"> | string;
    title?: Prisma.StringFilter<"Alert"> | string;
    description?: Prisma.StringFilter<"Alert"> | string;
    severity?: Prisma.StringFilter<"Alert"> | string;
    action?: Prisma.StringNullableFilter<"Alert"> | string | null;
    status?: Prisma.StringFilter<"Alert"> | string;
    createdAt?: Prisma.DateTimeFilter<"Alert"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableFilter<"Alert"> | Date | string | null;
    parcelId?: Prisma.IntFilter<"Alert"> | number;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
};
export type AlertOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    action?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    parcel?: Prisma.ParcelOrderByWithRelationInput;
};
export type AlertWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.AlertWhereInput | Prisma.AlertWhereInput[];
    OR?: Prisma.AlertWhereInput[];
    NOT?: Prisma.AlertWhereInput | Prisma.AlertWhereInput[];
    type?: Prisma.StringFilter<"Alert"> | string;
    title?: Prisma.StringFilter<"Alert"> | string;
    description?: Prisma.StringFilter<"Alert"> | string;
    severity?: Prisma.StringFilter<"Alert"> | string;
    action?: Prisma.StringNullableFilter<"Alert"> | string | null;
    status?: Prisma.StringFilter<"Alert"> | string;
    createdAt?: Prisma.DateTimeFilter<"Alert"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableFilter<"Alert"> | Date | string | null;
    parcelId?: Prisma.IntFilter<"Alert"> | number;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
}, "id">;
export type AlertOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    action?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    _count?: Prisma.AlertCountOrderByAggregateInput;
    _avg?: Prisma.AlertAvgOrderByAggregateInput;
    _max?: Prisma.AlertMaxOrderByAggregateInput;
    _min?: Prisma.AlertMinOrderByAggregateInput;
    _sum?: Prisma.AlertSumOrderByAggregateInput;
};
export type AlertScalarWhereWithAggregatesInput = {
    AND?: Prisma.AlertScalarWhereWithAggregatesInput | Prisma.AlertScalarWhereWithAggregatesInput[];
    OR?: Prisma.AlertScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AlertScalarWhereWithAggregatesInput | Prisma.AlertScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Alert"> | number;
    type?: Prisma.StringWithAggregatesFilter<"Alert"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Alert"> | string;
    description?: Prisma.StringWithAggregatesFilter<"Alert"> | string;
    severity?: Prisma.StringWithAggregatesFilter<"Alert"> | string;
    action?: Prisma.StringNullableWithAggregatesFilter<"Alert"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"Alert"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Alert"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Alert"> | Date | string | null;
    parcelId?: Prisma.IntWithAggregatesFilter<"Alert"> | number;
};
export type AlertCreateInput = {
    type: string;
    title: string;
    description: string;
    severity: string;
    action?: string | null;
    status?: string;
    createdAt?: Date | string;
    resolvedAt?: Date | string | null;
    parcel: Prisma.ParcelCreateNestedOneWithoutAlertsInput;
};
export type AlertUncheckedCreateInput = {
    id?: number;
    type: string;
    title: string;
    description: string;
    severity: string;
    action?: string | null;
    status?: string;
    createdAt?: Date | string;
    resolvedAt?: Date | string | null;
    parcelId: number;
};
export type AlertUpdateInput = {
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutAlertsNestedInput;
};
export type AlertUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type AlertCreateManyInput = {
    id?: number;
    type: string;
    title: string;
    description: string;
    severity: string;
    action?: string | null;
    status?: string;
    createdAt?: Date | string;
    resolvedAt?: Date | string | null;
    parcelId: number;
};
export type AlertUpdateManyMutationInput = {
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AlertUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type AlertListRelationFilter = {
    every?: Prisma.AlertWhereInput;
    some?: Prisma.AlertWhereInput;
    none?: Prisma.AlertWhereInput;
};
export type AlertOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AlertCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type AlertAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type AlertMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type AlertMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    severity?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type AlertSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type AlertCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.AlertCreateWithoutParcelInput, Prisma.AlertUncheckedCreateWithoutParcelInput> | Prisma.AlertCreateWithoutParcelInput[] | Prisma.AlertUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.AlertCreateOrConnectWithoutParcelInput | Prisma.AlertCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.AlertCreateManyParcelInputEnvelope;
    connect?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
};
export type AlertUncheckedCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.AlertCreateWithoutParcelInput, Prisma.AlertUncheckedCreateWithoutParcelInput> | Prisma.AlertCreateWithoutParcelInput[] | Prisma.AlertUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.AlertCreateOrConnectWithoutParcelInput | Prisma.AlertCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.AlertCreateManyParcelInputEnvelope;
    connect?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
};
export type AlertUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.AlertCreateWithoutParcelInput, Prisma.AlertUncheckedCreateWithoutParcelInput> | Prisma.AlertCreateWithoutParcelInput[] | Prisma.AlertUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.AlertCreateOrConnectWithoutParcelInput | Prisma.AlertCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.AlertUpsertWithWhereUniqueWithoutParcelInput | Prisma.AlertUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.AlertCreateManyParcelInputEnvelope;
    set?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    disconnect?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    delete?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    connect?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    update?: Prisma.AlertUpdateWithWhereUniqueWithoutParcelInput | Prisma.AlertUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.AlertUpdateManyWithWhereWithoutParcelInput | Prisma.AlertUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.AlertScalarWhereInput | Prisma.AlertScalarWhereInput[];
};
export type AlertUncheckedUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.AlertCreateWithoutParcelInput, Prisma.AlertUncheckedCreateWithoutParcelInput> | Prisma.AlertCreateWithoutParcelInput[] | Prisma.AlertUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.AlertCreateOrConnectWithoutParcelInput | Prisma.AlertCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.AlertUpsertWithWhereUniqueWithoutParcelInput | Prisma.AlertUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.AlertCreateManyParcelInputEnvelope;
    set?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    disconnect?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    delete?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    connect?: Prisma.AlertWhereUniqueInput | Prisma.AlertWhereUniqueInput[];
    update?: Prisma.AlertUpdateWithWhereUniqueWithoutParcelInput | Prisma.AlertUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.AlertUpdateManyWithWhereWithoutParcelInput | Prisma.AlertUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.AlertScalarWhereInput | Prisma.AlertScalarWhereInput[];
};
export type AlertCreateWithoutParcelInput = {
    type: string;
    title: string;
    description: string;
    severity: string;
    action?: string | null;
    status?: string;
    createdAt?: Date | string;
    resolvedAt?: Date | string | null;
};
export type AlertUncheckedCreateWithoutParcelInput = {
    id?: number;
    type: string;
    title: string;
    description: string;
    severity: string;
    action?: string | null;
    status?: string;
    createdAt?: Date | string;
    resolvedAt?: Date | string | null;
};
export type AlertCreateOrConnectWithoutParcelInput = {
    where: Prisma.AlertWhereUniqueInput;
    create: Prisma.XOR<Prisma.AlertCreateWithoutParcelInput, Prisma.AlertUncheckedCreateWithoutParcelInput>;
};
export type AlertCreateManyParcelInputEnvelope = {
    data: Prisma.AlertCreateManyParcelInput | Prisma.AlertCreateManyParcelInput[];
    skipDuplicates?: boolean;
};
export type AlertUpsertWithWhereUniqueWithoutParcelInput = {
    where: Prisma.AlertWhereUniqueInput;
    update: Prisma.XOR<Prisma.AlertUpdateWithoutParcelInput, Prisma.AlertUncheckedUpdateWithoutParcelInput>;
    create: Prisma.XOR<Prisma.AlertCreateWithoutParcelInput, Prisma.AlertUncheckedCreateWithoutParcelInput>;
};
export type AlertUpdateWithWhereUniqueWithoutParcelInput = {
    where: Prisma.AlertWhereUniqueInput;
    data: Prisma.XOR<Prisma.AlertUpdateWithoutParcelInput, Prisma.AlertUncheckedUpdateWithoutParcelInput>;
};
export type AlertUpdateManyWithWhereWithoutParcelInput = {
    where: Prisma.AlertScalarWhereInput;
    data: Prisma.XOR<Prisma.AlertUpdateManyMutationInput, Prisma.AlertUncheckedUpdateManyWithoutParcelInput>;
};
export type AlertScalarWhereInput = {
    AND?: Prisma.AlertScalarWhereInput | Prisma.AlertScalarWhereInput[];
    OR?: Prisma.AlertScalarWhereInput[];
    NOT?: Prisma.AlertScalarWhereInput | Prisma.AlertScalarWhereInput[];
    id?: Prisma.IntFilter<"Alert"> | number;
    type?: Prisma.StringFilter<"Alert"> | string;
    title?: Prisma.StringFilter<"Alert"> | string;
    description?: Prisma.StringFilter<"Alert"> | string;
    severity?: Prisma.StringFilter<"Alert"> | string;
    action?: Prisma.StringNullableFilter<"Alert"> | string | null;
    status?: Prisma.StringFilter<"Alert"> | string;
    createdAt?: Prisma.DateTimeFilter<"Alert"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableFilter<"Alert"> | Date | string | null;
    parcelId?: Prisma.IntFilter<"Alert"> | number;
};
export type AlertCreateManyParcelInput = {
    id?: number;
    type: string;
    title: string;
    description: string;
    severity: string;
    action?: string | null;
    status?: string;
    createdAt?: Date | string;
    resolvedAt?: Date | string | null;
};
export type AlertUpdateWithoutParcelInput = {
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AlertUncheckedUpdateWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AlertUncheckedUpdateManyWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    severity?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AlertSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    title?: boolean;
    description?: boolean;
    severity?: boolean;
    action?: boolean;
    status?: boolean;
    createdAt?: boolean;
    resolvedAt?: boolean;
    parcelId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["alert"]>;
export type AlertSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    title?: boolean;
    description?: boolean;
    severity?: boolean;
    action?: boolean;
    status?: boolean;
    createdAt?: boolean;
    resolvedAt?: boolean;
    parcelId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["alert"]>;
export type AlertSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    title?: boolean;
    description?: boolean;
    severity?: boolean;
    action?: boolean;
    status?: boolean;
    createdAt?: boolean;
    resolvedAt?: boolean;
    parcelId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["alert"]>;
export type AlertSelectScalar = {
    id?: boolean;
    type?: boolean;
    title?: boolean;
    description?: boolean;
    severity?: boolean;
    action?: boolean;
    status?: boolean;
    createdAt?: boolean;
    resolvedAt?: boolean;
    parcelId?: boolean;
};
export type AlertOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "type" | "title" | "description" | "severity" | "action" | "status" | "createdAt" | "resolvedAt" | "parcelId", ExtArgs["result"]["alert"]>;
export type AlertInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
};
export type AlertIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
};
export type AlertIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
};
export type $AlertPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Alert";
    objects: {
        parcel: Prisma.$ParcelPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        type: string;
        title: string;
        description: string;
        severity: string;
        action: string | null;
        status: string;
        createdAt: Date;
        resolvedAt: Date | null;
        parcelId: number;
    }, ExtArgs["result"]["alert"]>;
    composites: {};
};
export type AlertGetPayload<S extends boolean | null | undefined | AlertDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AlertPayload, S>;
export type AlertCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AlertFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AlertCountAggregateInputType | true;
};
export interface AlertDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Alert'];
        meta: {
            name: 'Alert';
        };
    };
    findUnique<T extends AlertFindUniqueArgs>(args: Prisma.SelectSubset<T, AlertFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AlertFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AlertFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AlertFindFirstArgs>(args?: Prisma.SelectSubset<T, AlertFindFirstArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AlertFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AlertFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AlertFindManyArgs>(args?: Prisma.SelectSubset<T, AlertFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AlertCreateArgs>(args: Prisma.SelectSubset<T, AlertCreateArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AlertCreateManyArgs>(args?: Prisma.SelectSubset<T, AlertCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AlertCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AlertCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AlertDeleteArgs>(args: Prisma.SelectSubset<T, AlertDeleteArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AlertUpdateArgs>(args: Prisma.SelectSubset<T, AlertUpdateArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AlertDeleteManyArgs>(args?: Prisma.SelectSubset<T, AlertDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AlertUpdateManyArgs>(args: Prisma.SelectSubset<T, AlertUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AlertUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AlertUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AlertUpsertArgs>(args: Prisma.SelectSubset<T, AlertUpsertArgs<ExtArgs>>): Prisma.Prisma__AlertClient<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AlertCountArgs>(args?: Prisma.Subset<T, AlertCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AlertCountAggregateOutputType> : number>;
    aggregate<T extends AlertAggregateArgs>(args: Prisma.Subset<T, AlertAggregateArgs>): Prisma.PrismaPromise<GetAlertAggregateType<T>>;
    groupBy<T extends AlertGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AlertGroupByArgs['orderBy'];
    } : {
        orderBy?: AlertGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AlertGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlertGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AlertFieldRefs;
}
export interface Prisma__AlertClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    parcel<T extends Prisma.ParcelDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ParcelDefaultArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AlertFieldRefs {
    readonly id: Prisma.FieldRef<"Alert", 'Int'>;
    readonly type: Prisma.FieldRef<"Alert", 'String'>;
    readonly title: Prisma.FieldRef<"Alert", 'String'>;
    readonly description: Prisma.FieldRef<"Alert", 'String'>;
    readonly severity: Prisma.FieldRef<"Alert", 'String'>;
    readonly action: Prisma.FieldRef<"Alert", 'String'>;
    readonly status: Prisma.FieldRef<"Alert", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Alert", 'DateTime'>;
    readonly resolvedAt: Prisma.FieldRef<"Alert", 'DateTime'>;
    readonly parcelId: Prisma.FieldRef<"Alert", 'Int'>;
}
export type AlertFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where: Prisma.AlertWhereUniqueInput;
};
export type AlertFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where: Prisma.AlertWhereUniqueInput;
};
export type AlertFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where?: Prisma.AlertWhereInput;
    orderBy?: Prisma.AlertOrderByWithRelationInput | Prisma.AlertOrderByWithRelationInput[];
    cursor?: Prisma.AlertWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AlertScalarFieldEnum | Prisma.AlertScalarFieldEnum[];
};
export type AlertFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where?: Prisma.AlertWhereInput;
    orderBy?: Prisma.AlertOrderByWithRelationInput | Prisma.AlertOrderByWithRelationInput[];
    cursor?: Prisma.AlertWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AlertScalarFieldEnum | Prisma.AlertScalarFieldEnum[];
};
export type AlertFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where?: Prisma.AlertWhereInput;
    orderBy?: Prisma.AlertOrderByWithRelationInput | Prisma.AlertOrderByWithRelationInput[];
    cursor?: Prisma.AlertWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AlertScalarFieldEnum | Prisma.AlertScalarFieldEnum[];
};
export type AlertCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AlertCreateInput, Prisma.AlertUncheckedCreateInput>;
};
export type AlertCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AlertCreateManyInput | Prisma.AlertCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AlertCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    data: Prisma.AlertCreateManyInput | Prisma.AlertCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AlertIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AlertUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AlertUpdateInput, Prisma.AlertUncheckedUpdateInput>;
    where: Prisma.AlertWhereUniqueInput;
};
export type AlertUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AlertUpdateManyMutationInput, Prisma.AlertUncheckedUpdateManyInput>;
    where?: Prisma.AlertWhereInput;
    limit?: number;
};
export type AlertUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AlertUpdateManyMutationInput, Prisma.AlertUncheckedUpdateManyInput>;
    where?: Prisma.AlertWhereInput;
    limit?: number;
    include?: Prisma.AlertIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AlertUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where: Prisma.AlertWhereUniqueInput;
    create: Prisma.XOR<Prisma.AlertCreateInput, Prisma.AlertUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AlertUpdateInput, Prisma.AlertUncheckedUpdateInput>;
};
export type AlertDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
    where: Prisma.AlertWhereUniqueInput;
};
export type AlertDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AlertWhereInput;
    limit?: number;
};
export type AlertDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AlertSelect<ExtArgs> | null;
    omit?: Prisma.AlertOmit<ExtArgs> | null;
    include?: Prisma.AlertInclude<ExtArgs> | null;
};
