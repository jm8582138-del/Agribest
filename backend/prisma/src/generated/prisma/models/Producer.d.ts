import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProducerModel = runtime.Types.Result.DefaultSelection<Prisma.$ProducerPayload>;
export type AggregateProducer = {
    _count: ProducerCountAggregateOutputType | null;
    _avg: ProducerAvgAggregateOutputType | null;
    _sum: ProducerSumAggregateOutputType | null;
    _min: ProducerMinAggregateOutputType | null;
    _max: ProducerMaxAggregateOutputType | null;
};
export type ProducerAvgAggregateOutputType = {
    id: number | null;
    userId: number | null;
};
export type ProducerSumAggregateOutputType = {
    id: number | null;
    userId: number | null;
};
export type ProducerMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    phone: string | null;
    email: string | null;
    createdAt: Date | null;
    userId: number | null;
};
export type ProducerMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    phone: string | null;
    email: string | null;
    createdAt: Date | null;
    userId: number | null;
};
export type ProducerCountAggregateOutputType = {
    id: number;
    name: number;
    phone: number;
    email: number;
    createdAt: number;
    userId: number;
    _all: number;
};
export type ProducerAvgAggregateInputType = {
    id?: true;
    userId?: true;
};
export type ProducerSumAggregateInputType = {
    id?: true;
    userId?: true;
};
export type ProducerMinAggregateInputType = {
    id?: true;
    name?: true;
    phone?: true;
    email?: true;
    createdAt?: true;
    userId?: true;
};
export type ProducerMaxAggregateInputType = {
    id?: true;
    name?: true;
    phone?: true;
    email?: true;
    createdAt?: true;
    userId?: true;
};
export type ProducerCountAggregateInputType = {
    id?: true;
    name?: true;
    phone?: true;
    email?: true;
    createdAt?: true;
    userId?: true;
    _all?: true;
};
export type ProducerAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProducerWhereInput;
    orderBy?: Prisma.ProducerOrderByWithRelationInput | Prisma.ProducerOrderByWithRelationInput[];
    cursor?: Prisma.ProducerWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProducerCountAggregateInputType;
    _avg?: ProducerAvgAggregateInputType;
    _sum?: ProducerSumAggregateInputType;
    _min?: ProducerMinAggregateInputType;
    _max?: ProducerMaxAggregateInputType;
};
export type GetProducerAggregateType<T extends ProducerAggregateArgs> = {
    [P in keyof T & keyof AggregateProducer]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProducer[P]> : Prisma.GetScalarType<T[P], AggregateProducer[P]>;
};
export type ProducerGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProducerWhereInput;
    orderBy?: Prisma.ProducerOrderByWithAggregationInput | Prisma.ProducerOrderByWithAggregationInput[];
    by: Prisma.ProducerScalarFieldEnum[] | Prisma.ProducerScalarFieldEnum;
    having?: Prisma.ProducerScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProducerCountAggregateInputType | true;
    _avg?: ProducerAvgAggregateInputType;
    _sum?: ProducerSumAggregateInputType;
    _min?: ProducerMinAggregateInputType;
    _max?: ProducerMaxAggregateInputType;
};
export type ProducerGroupByOutputType = {
    id: number;
    name: string;
    phone: string | null;
    email: string | null;
    createdAt: Date;
    userId: number | null;
    _count: ProducerCountAggregateOutputType | null;
    _avg: ProducerAvgAggregateOutputType | null;
    _sum: ProducerSumAggregateOutputType | null;
    _min: ProducerMinAggregateOutputType | null;
    _max: ProducerMaxAggregateOutputType | null;
};
export type GetProducerGroupByPayload<T extends ProducerGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProducerGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProducerGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProducerGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProducerGroupByOutputType[P]>;
}>>;
export type ProducerWhereInput = {
    AND?: Prisma.ProducerWhereInput | Prisma.ProducerWhereInput[];
    OR?: Prisma.ProducerWhereInput[];
    NOT?: Prisma.ProducerWhereInput | Prisma.ProducerWhereInput[];
    id?: Prisma.IntFilter<"Producer"> | number;
    name?: Prisma.StringFilter<"Producer"> | string;
    phone?: Prisma.StringNullableFilter<"Producer"> | string | null;
    email?: Prisma.StringNullableFilter<"Producer"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Producer"> | Date | string;
    userId?: Prisma.IntNullableFilter<"Producer"> | number | null;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    parcels?: Prisma.ParcelListRelationFilter;
};
export type ProducerOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    parcels?: Prisma.ParcelOrderByRelationAggregateInput;
};
export type ProducerWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.ProducerWhereInput | Prisma.ProducerWhereInput[];
    OR?: Prisma.ProducerWhereInput[];
    NOT?: Prisma.ProducerWhereInput | Prisma.ProducerWhereInput[];
    name?: Prisma.StringFilter<"Producer"> | string;
    phone?: Prisma.StringNullableFilter<"Producer"> | string | null;
    email?: Prisma.StringNullableFilter<"Producer"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Producer"> | Date | string;
    userId?: Prisma.IntNullableFilter<"Producer"> | number | null;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    parcels?: Prisma.ParcelListRelationFilter;
}, "id">;
export type ProducerOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ProducerCountOrderByAggregateInput;
    _avg?: Prisma.ProducerAvgOrderByAggregateInput;
    _max?: Prisma.ProducerMaxOrderByAggregateInput;
    _min?: Prisma.ProducerMinOrderByAggregateInput;
    _sum?: Prisma.ProducerSumOrderByAggregateInput;
};
export type ProducerScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProducerScalarWhereWithAggregatesInput | Prisma.ProducerScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProducerScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProducerScalarWhereWithAggregatesInput | Prisma.ProducerScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Producer"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Producer"> | string;
    phone?: Prisma.StringNullableWithAggregatesFilter<"Producer"> | string | null;
    email?: Prisma.StringNullableWithAggregatesFilter<"Producer"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Producer"> | Date | string;
    userId?: Prisma.IntNullableWithAggregatesFilter<"Producer"> | number | null;
};
export type ProducerCreateInput = {
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutProducersInput;
    parcels?: Prisma.ParcelCreateNestedManyWithoutProducerInput;
};
export type ProducerUncheckedCreateInput = {
    id?: number;
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    userId?: number | null;
    parcels?: Prisma.ParcelUncheckedCreateNestedManyWithoutProducerInput;
};
export type ProducerUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutProducersNestedInput;
    parcels?: Prisma.ParcelUpdateManyWithoutProducerNestedInput;
};
export type ProducerUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    parcels?: Prisma.ParcelUncheckedUpdateManyWithoutProducerNestedInput;
};
export type ProducerCreateManyInput = {
    id?: number;
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    userId?: number | null;
};
export type ProducerUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProducerUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type ProducerListRelationFilter = {
    every?: Prisma.ProducerWhereInput;
    some?: Prisma.ProducerWhereInput;
    none?: Prisma.ProducerWhereInput;
};
export type ProducerOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProducerCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ProducerAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ProducerMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ProducerMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ProducerSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ProducerScalarRelationFilter = {
    is?: Prisma.ProducerWhereInput;
    isNot?: Prisma.ProducerWhereInput;
};
export type ProducerCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ProducerCreateWithoutUserInput, Prisma.ProducerUncheckedCreateWithoutUserInput> | Prisma.ProducerCreateWithoutUserInput[] | Prisma.ProducerUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ProducerCreateOrConnectWithoutUserInput | Prisma.ProducerCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ProducerCreateManyUserInputEnvelope;
    connect?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
};
export type ProducerUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ProducerCreateWithoutUserInput, Prisma.ProducerUncheckedCreateWithoutUserInput> | Prisma.ProducerCreateWithoutUserInput[] | Prisma.ProducerUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ProducerCreateOrConnectWithoutUserInput | Prisma.ProducerCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ProducerCreateManyUserInputEnvelope;
    connect?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
};
export type ProducerUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ProducerCreateWithoutUserInput, Prisma.ProducerUncheckedCreateWithoutUserInput> | Prisma.ProducerCreateWithoutUserInput[] | Prisma.ProducerUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ProducerCreateOrConnectWithoutUserInput | Prisma.ProducerCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ProducerUpsertWithWhereUniqueWithoutUserInput | Prisma.ProducerUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ProducerCreateManyUserInputEnvelope;
    set?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    disconnect?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    delete?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    connect?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    update?: Prisma.ProducerUpdateWithWhereUniqueWithoutUserInput | Prisma.ProducerUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ProducerUpdateManyWithWhereWithoutUserInput | Prisma.ProducerUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ProducerScalarWhereInput | Prisma.ProducerScalarWhereInput[];
};
export type ProducerUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ProducerCreateWithoutUserInput, Prisma.ProducerUncheckedCreateWithoutUserInput> | Prisma.ProducerCreateWithoutUserInput[] | Prisma.ProducerUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ProducerCreateOrConnectWithoutUserInput | Prisma.ProducerCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ProducerUpsertWithWhereUniqueWithoutUserInput | Prisma.ProducerUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ProducerCreateManyUserInputEnvelope;
    set?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    disconnect?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    delete?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    connect?: Prisma.ProducerWhereUniqueInput | Prisma.ProducerWhereUniqueInput[];
    update?: Prisma.ProducerUpdateWithWhereUniqueWithoutUserInput | Prisma.ProducerUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ProducerUpdateManyWithWhereWithoutUserInput | Prisma.ProducerUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ProducerScalarWhereInput | Prisma.ProducerScalarWhereInput[];
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type ProducerCreateNestedOneWithoutParcelsInput = {
    create?: Prisma.XOR<Prisma.ProducerCreateWithoutParcelsInput, Prisma.ProducerUncheckedCreateWithoutParcelsInput>;
    connectOrCreate?: Prisma.ProducerCreateOrConnectWithoutParcelsInput;
    connect?: Prisma.ProducerWhereUniqueInput;
};
export type ProducerUpdateOneRequiredWithoutParcelsNestedInput = {
    create?: Prisma.XOR<Prisma.ProducerCreateWithoutParcelsInput, Prisma.ProducerUncheckedCreateWithoutParcelsInput>;
    connectOrCreate?: Prisma.ProducerCreateOrConnectWithoutParcelsInput;
    upsert?: Prisma.ProducerUpsertWithoutParcelsInput;
    connect?: Prisma.ProducerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProducerUpdateToOneWithWhereWithoutParcelsInput, Prisma.ProducerUpdateWithoutParcelsInput>, Prisma.ProducerUncheckedUpdateWithoutParcelsInput>;
};
export type ProducerCreateWithoutUserInput = {
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    parcels?: Prisma.ParcelCreateNestedManyWithoutProducerInput;
};
export type ProducerUncheckedCreateWithoutUserInput = {
    id?: number;
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    parcels?: Prisma.ParcelUncheckedCreateNestedManyWithoutProducerInput;
};
export type ProducerCreateOrConnectWithoutUserInput = {
    where: Prisma.ProducerWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProducerCreateWithoutUserInput, Prisma.ProducerUncheckedCreateWithoutUserInput>;
};
export type ProducerCreateManyUserInputEnvelope = {
    data: Prisma.ProducerCreateManyUserInput | Prisma.ProducerCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ProducerUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ProducerWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProducerUpdateWithoutUserInput, Prisma.ProducerUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ProducerCreateWithoutUserInput, Prisma.ProducerUncheckedCreateWithoutUserInput>;
};
export type ProducerUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ProducerWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProducerUpdateWithoutUserInput, Prisma.ProducerUncheckedUpdateWithoutUserInput>;
};
export type ProducerUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ProducerScalarWhereInput;
    data: Prisma.XOR<Prisma.ProducerUpdateManyMutationInput, Prisma.ProducerUncheckedUpdateManyWithoutUserInput>;
};
export type ProducerScalarWhereInput = {
    AND?: Prisma.ProducerScalarWhereInput | Prisma.ProducerScalarWhereInput[];
    OR?: Prisma.ProducerScalarWhereInput[];
    NOT?: Prisma.ProducerScalarWhereInput | Prisma.ProducerScalarWhereInput[];
    id?: Prisma.IntFilter<"Producer"> | number;
    name?: Prisma.StringFilter<"Producer"> | string;
    phone?: Prisma.StringNullableFilter<"Producer"> | string | null;
    email?: Prisma.StringNullableFilter<"Producer"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Producer"> | Date | string;
    userId?: Prisma.IntNullableFilter<"Producer"> | number | null;
};
export type ProducerCreateWithoutParcelsInput = {
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutProducersInput;
};
export type ProducerUncheckedCreateWithoutParcelsInput = {
    id?: number;
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    userId?: number | null;
};
export type ProducerCreateOrConnectWithoutParcelsInput = {
    where: Prisma.ProducerWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProducerCreateWithoutParcelsInput, Prisma.ProducerUncheckedCreateWithoutParcelsInput>;
};
export type ProducerUpsertWithoutParcelsInput = {
    update: Prisma.XOR<Prisma.ProducerUpdateWithoutParcelsInput, Prisma.ProducerUncheckedUpdateWithoutParcelsInput>;
    create: Prisma.XOR<Prisma.ProducerCreateWithoutParcelsInput, Prisma.ProducerUncheckedCreateWithoutParcelsInput>;
    where?: Prisma.ProducerWhereInput;
};
export type ProducerUpdateToOneWithWhereWithoutParcelsInput = {
    where?: Prisma.ProducerWhereInput;
    data: Prisma.XOR<Prisma.ProducerUpdateWithoutParcelsInput, Prisma.ProducerUncheckedUpdateWithoutParcelsInput>;
};
export type ProducerUpdateWithoutParcelsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutProducersNestedInput;
};
export type ProducerUncheckedUpdateWithoutParcelsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type ProducerCreateManyUserInput = {
    id?: number;
    name: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
};
export type ProducerUpdateWithoutUserInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcels?: Prisma.ParcelUpdateManyWithoutProducerNestedInput;
};
export type ProducerUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcels?: Prisma.ParcelUncheckedUpdateManyWithoutProducerNestedInput;
};
export type ProducerUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProducerCountOutputType = {
    parcels: number;
};
export type ProducerCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcels?: boolean | ProducerCountOutputTypeCountParcelsArgs;
};
export type ProducerCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerCountOutputTypeSelect<ExtArgs> | null;
};
export type ProducerCountOutputTypeCountParcelsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParcelWhereInput;
};
export type ProducerSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    createdAt?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.Producer$userArgs<ExtArgs>;
    parcels?: boolean | Prisma.Producer$parcelsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProducerCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["producer"]>;
export type ProducerSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    createdAt?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.Producer$userArgs<ExtArgs>;
}, ExtArgs["result"]["producer"]>;
export type ProducerSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    createdAt?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.Producer$userArgs<ExtArgs>;
}, ExtArgs["result"]["producer"]>;
export type ProducerSelectScalar = {
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    createdAt?: boolean;
    userId?: boolean;
};
export type ProducerOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "phone" | "email" | "createdAt" | "userId", ExtArgs["result"]["producer"]>;
export type ProducerInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.Producer$userArgs<ExtArgs>;
    parcels?: boolean | Prisma.Producer$parcelsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProducerCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ProducerIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.Producer$userArgs<ExtArgs>;
};
export type ProducerIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.Producer$userArgs<ExtArgs>;
};
export type $ProducerPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Producer";
    objects: {
        user: Prisma.$UserPayload<ExtArgs> | null;
        parcels: Prisma.$ParcelPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        phone: string | null;
        email: string | null;
        createdAt: Date;
        userId: number | null;
    }, ExtArgs["result"]["producer"]>;
    composites: {};
};
export type ProducerGetPayload<S extends boolean | null | undefined | ProducerDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProducerPayload, S>;
export type ProducerCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProducerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProducerCountAggregateInputType | true;
};
export interface ProducerDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Producer'];
        meta: {
            name: 'Producer';
        };
    };
    findUnique<T extends ProducerFindUniqueArgs>(args: Prisma.SelectSubset<T, ProducerFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProducerFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProducerFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProducerFindFirstArgs>(args?: Prisma.SelectSubset<T, ProducerFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProducerFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProducerFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProducerFindManyArgs>(args?: Prisma.SelectSubset<T, ProducerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProducerCreateArgs>(args: Prisma.SelectSubset<T, ProducerCreateArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProducerCreateManyArgs>(args?: Prisma.SelectSubset<T, ProducerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProducerCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProducerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProducerDeleteArgs>(args: Prisma.SelectSubset<T, ProducerDeleteArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProducerUpdateArgs>(args: Prisma.SelectSubset<T, ProducerUpdateArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProducerDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProducerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProducerUpdateManyArgs>(args: Prisma.SelectSubset<T, ProducerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProducerUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProducerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProducerUpsertArgs>(args: Prisma.SelectSubset<T, ProducerUpsertArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProducerCountArgs>(args?: Prisma.Subset<T, ProducerCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProducerCountAggregateOutputType> : number>;
    aggregate<T extends ProducerAggregateArgs>(args: Prisma.Subset<T, ProducerAggregateArgs>): Prisma.PrismaPromise<GetProducerAggregateType<T>>;
    groupBy<T extends ProducerGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProducerGroupByArgs['orderBy'];
    } : {
        orderBy?: ProducerGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProducerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProducerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProducerFieldRefs;
}
export interface Prisma__ProducerClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.Producer$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Producer$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    parcels<T extends Prisma.Producer$parcelsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Producer$parcelsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProducerFieldRefs {
    readonly id: Prisma.FieldRef<"Producer", 'Int'>;
    readonly name: Prisma.FieldRef<"Producer", 'String'>;
    readonly phone: Prisma.FieldRef<"Producer", 'String'>;
    readonly email: Prisma.FieldRef<"Producer", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Producer", 'DateTime'>;
    readonly userId: Prisma.FieldRef<"Producer", 'Int'>;
}
export type ProducerFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where: Prisma.ProducerWhereUniqueInput;
};
export type ProducerFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where: Prisma.ProducerWhereUniqueInput;
};
export type ProducerFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where?: Prisma.ProducerWhereInput;
    orderBy?: Prisma.ProducerOrderByWithRelationInput | Prisma.ProducerOrderByWithRelationInput[];
    cursor?: Prisma.ProducerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProducerScalarFieldEnum | Prisma.ProducerScalarFieldEnum[];
};
export type ProducerFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where?: Prisma.ProducerWhereInput;
    orderBy?: Prisma.ProducerOrderByWithRelationInput | Prisma.ProducerOrderByWithRelationInput[];
    cursor?: Prisma.ProducerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProducerScalarFieldEnum | Prisma.ProducerScalarFieldEnum[];
};
export type ProducerFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where?: Prisma.ProducerWhereInput;
    orderBy?: Prisma.ProducerOrderByWithRelationInput | Prisma.ProducerOrderByWithRelationInput[];
    cursor?: Prisma.ProducerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProducerScalarFieldEnum | Prisma.ProducerScalarFieldEnum[];
};
export type ProducerCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProducerCreateInput, Prisma.ProducerUncheckedCreateInput>;
};
export type ProducerCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProducerCreateManyInput | Prisma.ProducerCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProducerCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    data: Prisma.ProducerCreateManyInput | Prisma.ProducerCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ProducerIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ProducerUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProducerUpdateInput, Prisma.ProducerUncheckedUpdateInput>;
    where: Prisma.ProducerWhereUniqueInput;
};
export type ProducerUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProducerUpdateManyMutationInput, Prisma.ProducerUncheckedUpdateManyInput>;
    where?: Prisma.ProducerWhereInput;
    limit?: number;
};
export type ProducerUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProducerUpdateManyMutationInput, Prisma.ProducerUncheckedUpdateManyInput>;
    where?: Prisma.ProducerWhereInput;
    limit?: number;
    include?: Prisma.ProducerIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ProducerUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where: Prisma.ProducerWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProducerCreateInput, Prisma.ProducerUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProducerUpdateInput, Prisma.ProducerUncheckedUpdateInput>;
};
export type ProducerDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
    where: Prisma.ProducerWhereUniqueInput;
};
export type ProducerDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProducerWhereInput;
    limit?: number;
};
export type Producer$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type Producer$parcelsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    where?: Prisma.ParcelWhereInput;
    orderBy?: Prisma.ParcelOrderByWithRelationInput | Prisma.ParcelOrderByWithRelationInput[];
    cursor?: Prisma.ParcelWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ParcelScalarFieldEnum | Prisma.ParcelScalarFieldEnum[];
};
export type ProducerDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProducerSelect<ExtArgs> | null;
    omit?: Prisma.ProducerOmit<ExtArgs> | null;
    include?: Prisma.ProducerInclude<ExtArgs> | null;
};
