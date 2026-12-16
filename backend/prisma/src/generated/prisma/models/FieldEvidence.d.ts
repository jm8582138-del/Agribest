import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FieldEvidenceModel = runtime.Types.Result.DefaultSelection<Prisma.$FieldEvidencePayload>;
export type AggregateFieldEvidence = {
    _count: FieldEvidenceCountAggregateOutputType | null;
    _avg: FieldEvidenceAvgAggregateOutputType | null;
    _sum: FieldEvidenceSumAggregateOutputType | null;
    _min: FieldEvidenceMinAggregateOutputType | null;
    _max: FieldEvidenceMaxAggregateOutputType | null;
};
export type FieldEvidenceAvgAggregateOutputType = {
    id: number | null;
    latitude: number | null;
    longitude: number | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type FieldEvidenceSumAggregateOutputType = {
    id: number | null;
    latitude: number | null;
    longitude: number | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type FieldEvidenceMinAggregateOutputType = {
    id: number | null;
    mediaType: string | null;
    fileUrl: string | null;
    description: string | null;
    capturedAt: Date | null;
    latitude: number | null;
    longitude: number | null;
    createdAt: Date | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type FieldEvidenceMaxAggregateOutputType = {
    id: number | null;
    mediaType: string | null;
    fileUrl: string | null;
    description: string | null;
    capturedAt: Date | null;
    latitude: number | null;
    longitude: number | null;
    createdAt: Date | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type FieldEvidenceCountAggregateOutputType = {
    id: number;
    mediaType: number;
    fileUrl: number;
    description: number;
    capturedAt: number;
    latitude: number;
    longitude: number;
    createdAt: number;
    parcelId: number;
    plantingId: number;
    _all: number;
};
export type FieldEvidenceAvgAggregateInputType = {
    id?: true;
    latitude?: true;
    longitude?: true;
    parcelId?: true;
    plantingId?: true;
};
export type FieldEvidenceSumAggregateInputType = {
    id?: true;
    latitude?: true;
    longitude?: true;
    parcelId?: true;
    plantingId?: true;
};
export type FieldEvidenceMinAggregateInputType = {
    id?: true;
    mediaType?: true;
    fileUrl?: true;
    description?: true;
    capturedAt?: true;
    latitude?: true;
    longitude?: true;
    createdAt?: true;
    parcelId?: true;
    plantingId?: true;
};
export type FieldEvidenceMaxAggregateInputType = {
    id?: true;
    mediaType?: true;
    fileUrl?: true;
    description?: true;
    capturedAt?: true;
    latitude?: true;
    longitude?: true;
    createdAt?: true;
    parcelId?: true;
    plantingId?: true;
};
export type FieldEvidenceCountAggregateInputType = {
    id?: true;
    mediaType?: true;
    fileUrl?: true;
    description?: true;
    capturedAt?: true;
    latitude?: true;
    longitude?: true;
    createdAt?: true;
    parcelId?: true;
    plantingId?: true;
    _all?: true;
};
export type FieldEvidenceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldEvidenceWhereInput;
    orderBy?: Prisma.FieldEvidenceOrderByWithRelationInput | Prisma.FieldEvidenceOrderByWithRelationInput[];
    cursor?: Prisma.FieldEvidenceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FieldEvidenceCountAggregateInputType;
    _avg?: FieldEvidenceAvgAggregateInputType;
    _sum?: FieldEvidenceSumAggregateInputType;
    _min?: FieldEvidenceMinAggregateInputType;
    _max?: FieldEvidenceMaxAggregateInputType;
};
export type GetFieldEvidenceAggregateType<T extends FieldEvidenceAggregateArgs> = {
    [P in keyof T & keyof AggregateFieldEvidence]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFieldEvidence[P]> : Prisma.GetScalarType<T[P], AggregateFieldEvidence[P]>;
};
export type FieldEvidenceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldEvidenceWhereInput;
    orderBy?: Prisma.FieldEvidenceOrderByWithAggregationInput | Prisma.FieldEvidenceOrderByWithAggregationInput[];
    by: Prisma.FieldEvidenceScalarFieldEnum[] | Prisma.FieldEvidenceScalarFieldEnum;
    having?: Prisma.FieldEvidenceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FieldEvidenceCountAggregateInputType | true;
    _avg?: FieldEvidenceAvgAggregateInputType;
    _sum?: FieldEvidenceSumAggregateInputType;
    _min?: FieldEvidenceMinAggregateInputType;
    _max?: FieldEvidenceMaxAggregateInputType;
};
export type FieldEvidenceGroupByOutputType = {
    id: number;
    mediaType: string;
    fileUrl: string;
    description: string | null;
    capturedAt: Date | null;
    latitude: number | null;
    longitude: number | null;
    createdAt: Date;
    parcelId: number;
    plantingId: number | null;
    _count: FieldEvidenceCountAggregateOutputType | null;
    _avg: FieldEvidenceAvgAggregateOutputType | null;
    _sum: FieldEvidenceSumAggregateOutputType | null;
    _min: FieldEvidenceMinAggregateOutputType | null;
    _max: FieldEvidenceMaxAggregateOutputType | null;
};
export type GetFieldEvidenceGroupByPayload<T extends FieldEvidenceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FieldEvidenceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FieldEvidenceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FieldEvidenceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FieldEvidenceGroupByOutputType[P]>;
}>>;
export type FieldEvidenceWhereInput = {
    AND?: Prisma.FieldEvidenceWhereInput | Prisma.FieldEvidenceWhereInput[];
    OR?: Prisma.FieldEvidenceWhereInput[];
    NOT?: Prisma.FieldEvidenceWhereInput | Prisma.FieldEvidenceWhereInput[];
    id?: Prisma.IntFilter<"FieldEvidence"> | number;
    mediaType?: Prisma.StringFilter<"FieldEvidence"> | string;
    fileUrl?: Prisma.StringFilter<"FieldEvidence"> | string;
    description?: Prisma.StringNullableFilter<"FieldEvidence"> | string | null;
    capturedAt?: Prisma.DateTimeNullableFilter<"FieldEvidence"> | Date | string | null;
    latitude?: Prisma.FloatNullableFilter<"FieldEvidence"> | number | null;
    longitude?: Prisma.FloatNullableFilter<"FieldEvidence"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"FieldEvidence"> | Date | string;
    parcelId?: Prisma.IntFilter<"FieldEvidence"> | number;
    plantingId?: Prisma.IntNullableFilter<"FieldEvidence"> | number | null;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
    planting?: Prisma.XOR<Prisma.PlantingNullableScalarRelationFilter, Prisma.PlantingWhereInput> | null;
};
export type FieldEvidenceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    mediaType?: Prisma.SortOrder;
    fileUrl?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    capturedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    latitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrderInput | Prisma.SortOrder;
    parcel?: Prisma.ParcelOrderByWithRelationInput;
    planting?: Prisma.PlantingOrderByWithRelationInput;
};
export type FieldEvidenceWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.FieldEvidenceWhereInput | Prisma.FieldEvidenceWhereInput[];
    OR?: Prisma.FieldEvidenceWhereInput[];
    NOT?: Prisma.FieldEvidenceWhereInput | Prisma.FieldEvidenceWhereInput[];
    mediaType?: Prisma.StringFilter<"FieldEvidence"> | string;
    fileUrl?: Prisma.StringFilter<"FieldEvidence"> | string;
    description?: Prisma.StringNullableFilter<"FieldEvidence"> | string | null;
    capturedAt?: Prisma.DateTimeNullableFilter<"FieldEvidence"> | Date | string | null;
    latitude?: Prisma.FloatNullableFilter<"FieldEvidence"> | number | null;
    longitude?: Prisma.FloatNullableFilter<"FieldEvidence"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"FieldEvidence"> | Date | string;
    parcelId?: Prisma.IntFilter<"FieldEvidence"> | number;
    plantingId?: Prisma.IntNullableFilter<"FieldEvidence"> | number | null;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
    planting?: Prisma.XOR<Prisma.PlantingNullableScalarRelationFilter, Prisma.PlantingWhereInput> | null;
}, "id">;
export type FieldEvidenceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    mediaType?: Prisma.SortOrder;
    fileUrl?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    capturedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    latitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FieldEvidenceCountOrderByAggregateInput;
    _avg?: Prisma.FieldEvidenceAvgOrderByAggregateInput;
    _max?: Prisma.FieldEvidenceMaxOrderByAggregateInput;
    _min?: Prisma.FieldEvidenceMinOrderByAggregateInput;
    _sum?: Prisma.FieldEvidenceSumOrderByAggregateInput;
};
export type FieldEvidenceScalarWhereWithAggregatesInput = {
    AND?: Prisma.FieldEvidenceScalarWhereWithAggregatesInput | Prisma.FieldEvidenceScalarWhereWithAggregatesInput[];
    OR?: Prisma.FieldEvidenceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FieldEvidenceScalarWhereWithAggregatesInput | Prisma.FieldEvidenceScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"FieldEvidence"> | number;
    mediaType?: Prisma.StringWithAggregatesFilter<"FieldEvidence"> | string;
    fileUrl?: Prisma.StringWithAggregatesFilter<"FieldEvidence"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"FieldEvidence"> | string | null;
    capturedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"FieldEvidence"> | Date | string | null;
    latitude?: Prisma.FloatNullableWithAggregatesFilter<"FieldEvidence"> | number | null;
    longitude?: Prisma.FloatNullableWithAggregatesFilter<"FieldEvidence"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"FieldEvidence"> | Date | string;
    parcelId?: Prisma.IntWithAggregatesFilter<"FieldEvidence"> | number;
    plantingId?: Prisma.IntNullableWithAggregatesFilter<"FieldEvidence"> | number | null;
};
export type FieldEvidenceCreateInput = {
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutEvidencesInput;
    planting?: Prisma.PlantingCreateNestedOneWithoutEvidencesInput;
};
export type FieldEvidenceUncheckedCreateInput = {
    id?: number;
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    parcelId: number;
    plantingId?: number | null;
};
export type FieldEvidenceUpdateInput = {
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutEvidencesNestedInput;
    planting?: Prisma.PlantingUpdateOneWithoutEvidencesNestedInput;
};
export type FieldEvidenceUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FieldEvidenceCreateManyInput = {
    id?: number;
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    parcelId: number;
    plantingId?: number | null;
};
export type FieldEvidenceUpdateManyMutationInput = {
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FieldEvidenceUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FieldEvidenceListRelationFilter = {
    every?: Prisma.FieldEvidenceWhereInput;
    some?: Prisma.FieldEvidenceWhereInput;
    none?: Prisma.FieldEvidenceWhereInput;
};
export type FieldEvidenceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FieldEvidenceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mediaType?: Prisma.SortOrder;
    fileUrl?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    capturedAt?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type FieldEvidenceAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type FieldEvidenceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mediaType?: Prisma.SortOrder;
    fileUrl?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    capturedAt?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type FieldEvidenceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    mediaType?: Prisma.SortOrder;
    fileUrl?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    capturedAt?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type FieldEvidenceSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type FieldEvidenceCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutParcelInput, Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput> | Prisma.FieldEvidenceCreateWithoutParcelInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput | Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.FieldEvidenceCreateManyParcelInputEnvelope;
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
};
export type FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutParcelInput, Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput> | Prisma.FieldEvidenceCreateWithoutParcelInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput | Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.FieldEvidenceCreateManyParcelInputEnvelope;
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
};
export type FieldEvidenceUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutParcelInput, Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput> | Prisma.FieldEvidenceCreateWithoutParcelInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput | Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutParcelInput | Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.FieldEvidenceCreateManyParcelInputEnvelope;
    set?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    disconnect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    delete?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    update?: Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutParcelInput | Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.FieldEvidenceUpdateManyWithWhereWithoutParcelInput | Prisma.FieldEvidenceUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.FieldEvidenceScalarWhereInput | Prisma.FieldEvidenceScalarWhereInput[];
};
export type FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutParcelInput, Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput> | Prisma.FieldEvidenceCreateWithoutParcelInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput | Prisma.FieldEvidenceCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutParcelInput | Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.FieldEvidenceCreateManyParcelInputEnvelope;
    set?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    disconnect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    delete?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    update?: Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutParcelInput | Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.FieldEvidenceUpdateManyWithWhereWithoutParcelInput | Prisma.FieldEvidenceUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.FieldEvidenceScalarWhereInput | Prisma.FieldEvidenceScalarWhereInput[];
};
export type FieldEvidenceCreateNestedManyWithoutPlantingInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput> | Prisma.FieldEvidenceCreateWithoutPlantingInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput | Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput[];
    createMany?: Prisma.FieldEvidenceCreateManyPlantingInputEnvelope;
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
};
export type FieldEvidenceUncheckedCreateNestedManyWithoutPlantingInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput> | Prisma.FieldEvidenceCreateWithoutPlantingInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput | Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput[];
    createMany?: Prisma.FieldEvidenceCreateManyPlantingInputEnvelope;
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
};
export type FieldEvidenceUpdateManyWithoutPlantingNestedInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput> | Prisma.FieldEvidenceCreateWithoutPlantingInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput | Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput[];
    upsert?: Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutPlantingInput | Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutPlantingInput[];
    createMany?: Prisma.FieldEvidenceCreateManyPlantingInputEnvelope;
    set?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    disconnect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    delete?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    update?: Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutPlantingInput | Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutPlantingInput[];
    updateMany?: Prisma.FieldEvidenceUpdateManyWithWhereWithoutPlantingInput | Prisma.FieldEvidenceUpdateManyWithWhereWithoutPlantingInput[];
    deleteMany?: Prisma.FieldEvidenceScalarWhereInput | Prisma.FieldEvidenceScalarWhereInput[];
};
export type FieldEvidenceUncheckedUpdateManyWithoutPlantingNestedInput = {
    create?: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput> | Prisma.FieldEvidenceCreateWithoutPlantingInput[] | Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput | Prisma.FieldEvidenceCreateOrConnectWithoutPlantingInput[];
    upsert?: Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutPlantingInput | Prisma.FieldEvidenceUpsertWithWhereUniqueWithoutPlantingInput[];
    createMany?: Prisma.FieldEvidenceCreateManyPlantingInputEnvelope;
    set?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    disconnect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    delete?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    connect?: Prisma.FieldEvidenceWhereUniqueInput | Prisma.FieldEvidenceWhereUniqueInput[];
    update?: Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutPlantingInput | Prisma.FieldEvidenceUpdateWithWhereUniqueWithoutPlantingInput[];
    updateMany?: Prisma.FieldEvidenceUpdateManyWithWhereWithoutPlantingInput | Prisma.FieldEvidenceUpdateManyWithWhereWithoutPlantingInput[];
    deleteMany?: Prisma.FieldEvidenceScalarWhereInput | Prisma.FieldEvidenceScalarWhereInput[];
};
export type FieldEvidenceCreateWithoutParcelInput = {
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    planting?: Prisma.PlantingCreateNestedOneWithoutEvidencesInput;
};
export type FieldEvidenceUncheckedCreateWithoutParcelInput = {
    id?: number;
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    plantingId?: number | null;
};
export type FieldEvidenceCreateOrConnectWithoutParcelInput = {
    where: Prisma.FieldEvidenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutParcelInput, Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput>;
};
export type FieldEvidenceCreateManyParcelInputEnvelope = {
    data: Prisma.FieldEvidenceCreateManyParcelInput | Prisma.FieldEvidenceCreateManyParcelInput[];
    skipDuplicates?: boolean;
};
export type FieldEvidenceUpsertWithWhereUniqueWithoutParcelInput = {
    where: Prisma.FieldEvidenceWhereUniqueInput;
    update: Prisma.XOR<Prisma.FieldEvidenceUpdateWithoutParcelInput, Prisma.FieldEvidenceUncheckedUpdateWithoutParcelInput>;
    create: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutParcelInput, Prisma.FieldEvidenceUncheckedCreateWithoutParcelInput>;
};
export type FieldEvidenceUpdateWithWhereUniqueWithoutParcelInput = {
    where: Prisma.FieldEvidenceWhereUniqueInput;
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateWithoutParcelInput, Prisma.FieldEvidenceUncheckedUpdateWithoutParcelInput>;
};
export type FieldEvidenceUpdateManyWithWhereWithoutParcelInput = {
    where: Prisma.FieldEvidenceScalarWhereInput;
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateManyMutationInput, Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelInput>;
};
export type FieldEvidenceScalarWhereInput = {
    AND?: Prisma.FieldEvidenceScalarWhereInput | Prisma.FieldEvidenceScalarWhereInput[];
    OR?: Prisma.FieldEvidenceScalarWhereInput[];
    NOT?: Prisma.FieldEvidenceScalarWhereInput | Prisma.FieldEvidenceScalarWhereInput[];
    id?: Prisma.IntFilter<"FieldEvidence"> | number;
    mediaType?: Prisma.StringFilter<"FieldEvidence"> | string;
    fileUrl?: Prisma.StringFilter<"FieldEvidence"> | string;
    description?: Prisma.StringNullableFilter<"FieldEvidence"> | string | null;
    capturedAt?: Prisma.DateTimeNullableFilter<"FieldEvidence"> | Date | string | null;
    latitude?: Prisma.FloatNullableFilter<"FieldEvidence"> | number | null;
    longitude?: Prisma.FloatNullableFilter<"FieldEvidence"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"FieldEvidence"> | Date | string;
    parcelId?: Prisma.IntFilter<"FieldEvidence"> | number;
    plantingId?: Prisma.IntNullableFilter<"FieldEvidence"> | number | null;
};
export type FieldEvidenceCreateWithoutPlantingInput = {
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutEvidencesInput;
};
export type FieldEvidenceUncheckedCreateWithoutPlantingInput = {
    id?: number;
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    parcelId: number;
};
export type FieldEvidenceCreateOrConnectWithoutPlantingInput = {
    where: Prisma.FieldEvidenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput>;
};
export type FieldEvidenceCreateManyPlantingInputEnvelope = {
    data: Prisma.FieldEvidenceCreateManyPlantingInput | Prisma.FieldEvidenceCreateManyPlantingInput[];
    skipDuplicates?: boolean;
};
export type FieldEvidenceUpsertWithWhereUniqueWithoutPlantingInput = {
    where: Prisma.FieldEvidenceWhereUniqueInput;
    update: Prisma.XOR<Prisma.FieldEvidenceUpdateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedUpdateWithoutPlantingInput>;
    create: Prisma.XOR<Prisma.FieldEvidenceCreateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedCreateWithoutPlantingInput>;
};
export type FieldEvidenceUpdateWithWhereUniqueWithoutPlantingInput = {
    where: Prisma.FieldEvidenceWhereUniqueInput;
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateWithoutPlantingInput, Prisma.FieldEvidenceUncheckedUpdateWithoutPlantingInput>;
};
export type FieldEvidenceUpdateManyWithWhereWithoutPlantingInput = {
    where: Prisma.FieldEvidenceScalarWhereInput;
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateManyMutationInput, Prisma.FieldEvidenceUncheckedUpdateManyWithoutPlantingInput>;
};
export type FieldEvidenceCreateManyParcelInput = {
    id?: number;
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    plantingId?: number | null;
};
export type FieldEvidenceUpdateWithoutParcelInput = {
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    planting?: Prisma.PlantingUpdateOneWithoutEvidencesNestedInput;
};
export type FieldEvidenceUncheckedUpdateWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FieldEvidenceUncheckedUpdateManyWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FieldEvidenceCreateManyPlantingInput = {
    id?: number;
    mediaType: string;
    fileUrl: string;
    description?: string | null;
    capturedAt?: Date | string | null;
    latitude?: number | null;
    longitude?: number | null;
    createdAt?: Date | string;
    parcelId: number;
};
export type FieldEvidenceUpdateWithoutPlantingInput = {
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutEvidencesNestedInput;
};
export type FieldEvidenceUncheckedUpdateWithoutPlantingInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type FieldEvidenceUncheckedUpdateManyWithoutPlantingInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    mediaType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capturedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type FieldEvidenceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    mediaType?: boolean;
    fileUrl?: boolean;
    description?: boolean;
    capturedAt?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.FieldEvidence$plantingArgs<ExtArgs>;
}, ExtArgs["result"]["fieldEvidence"]>;
export type FieldEvidenceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    mediaType?: boolean;
    fileUrl?: boolean;
    description?: boolean;
    capturedAt?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.FieldEvidence$plantingArgs<ExtArgs>;
}, ExtArgs["result"]["fieldEvidence"]>;
export type FieldEvidenceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    mediaType?: boolean;
    fileUrl?: boolean;
    description?: boolean;
    capturedAt?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.FieldEvidence$plantingArgs<ExtArgs>;
}, ExtArgs["result"]["fieldEvidence"]>;
export type FieldEvidenceSelectScalar = {
    id?: boolean;
    mediaType?: boolean;
    fileUrl?: boolean;
    description?: boolean;
    capturedAt?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
};
export type FieldEvidenceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "mediaType" | "fileUrl" | "description" | "capturedAt" | "latitude" | "longitude" | "createdAt" | "parcelId" | "plantingId", ExtArgs["result"]["fieldEvidence"]>;
export type FieldEvidenceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.FieldEvidence$plantingArgs<ExtArgs>;
};
export type FieldEvidenceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.FieldEvidence$plantingArgs<ExtArgs>;
};
export type FieldEvidenceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.FieldEvidence$plantingArgs<ExtArgs>;
};
export type $FieldEvidencePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FieldEvidence";
    objects: {
        parcel: Prisma.$ParcelPayload<ExtArgs>;
        planting: Prisma.$PlantingPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        mediaType: string;
        fileUrl: string;
        description: string | null;
        capturedAt: Date | null;
        latitude: number | null;
        longitude: number | null;
        createdAt: Date;
        parcelId: number;
        plantingId: number | null;
    }, ExtArgs["result"]["fieldEvidence"]>;
    composites: {};
};
export type FieldEvidenceGetPayload<S extends boolean | null | undefined | FieldEvidenceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload, S>;
export type FieldEvidenceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FieldEvidenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FieldEvidenceCountAggregateInputType | true;
};
export interface FieldEvidenceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FieldEvidence'];
        meta: {
            name: 'FieldEvidence';
        };
    };
    findUnique<T extends FieldEvidenceFindUniqueArgs>(args: Prisma.SelectSubset<T, FieldEvidenceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FieldEvidenceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FieldEvidenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FieldEvidenceFindFirstArgs>(args?: Prisma.SelectSubset<T, FieldEvidenceFindFirstArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FieldEvidenceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FieldEvidenceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FieldEvidenceFindManyArgs>(args?: Prisma.SelectSubset<T, FieldEvidenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FieldEvidenceCreateArgs>(args: Prisma.SelectSubset<T, FieldEvidenceCreateArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FieldEvidenceCreateManyArgs>(args?: Prisma.SelectSubset<T, FieldEvidenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FieldEvidenceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FieldEvidenceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FieldEvidenceDeleteArgs>(args: Prisma.SelectSubset<T, FieldEvidenceDeleteArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FieldEvidenceUpdateArgs>(args: Prisma.SelectSubset<T, FieldEvidenceUpdateArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FieldEvidenceDeleteManyArgs>(args?: Prisma.SelectSubset<T, FieldEvidenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FieldEvidenceUpdateManyArgs>(args: Prisma.SelectSubset<T, FieldEvidenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FieldEvidenceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FieldEvidenceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FieldEvidenceUpsertArgs>(args: Prisma.SelectSubset<T, FieldEvidenceUpsertArgs<ExtArgs>>): Prisma.Prisma__FieldEvidenceClient<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FieldEvidenceCountArgs>(args?: Prisma.Subset<T, FieldEvidenceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FieldEvidenceCountAggregateOutputType> : number>;
    aggregate<T extends FieldEvidenceAggregateArgs>(args: Prisma.Subset<T, FieldEvidenceAggregateArgs>): Prisma.PrismaPromise<GetFieldEvidenceAggregateType<T>>;
    groupBy<T extends FieldEvidenceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FieldEvidenceGroupByArgs['orderBy'];
    } : {
        orderBy?: FieldEvidenceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FieldEvidenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFieldEvidenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FieldEvidenceFieldRefs;
}
export interface Prisma__FieldEvidenceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    parcel<T extends Prisma.ParcelDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ParcelDefaultArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    planting<T extends Prisma.FieldEvidence$plantingArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FieldEvidence$plantingArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FieldEvidenceFieldRefs {
    readonly id: Prisma.FieldRef<"FieldEvidence", 'Int'>;
    readonly mediaType: Prisma.FieldRef<"FieldEvidence", 'String'>;
    readonly fileUrl: Prisma.FieldRef<"FieldEvidence", 'String'>;
    readonly description: Prisma.FieldRef<"FieldEvidence", 'String'>;
    readonly capturedAt: Prisma.FieldRef<"FieldEvidence", 'DateTime'>;
    readonly latitude: Prisma.FieldRef<"FieldEvidence", 'Float'>;
    readonly longitude: Prisma.FieldRef<"FieldEvidence", 'Float'>;
    readonly createdAt: Prisma.FieldRef<"FieldEvidence", 'DateTime'>;
    readonly parcelId: Prisma.FieldRef<"FieldEvidence", 'Int'>;
    readonly plantingId: Prisma.FieldRef<"FieldEvidence", 'Int'>;
}
export type FieldEvidenceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where: Prisma.FieldEvidenceWhereUniqueInput;
};
export type FieldEvidenceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where: Prisma.FieldEvidenceWhereUniqueInput;
};
export type FieldEvidenceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where?: Prisma.FieldEvidenceWhereInput;
    orderBy?: Prisma.FieldEvidenceOrderByWithRelationInput | Prisma.FieldEvidenceOrderByWithRelationInput[];
    cursor?: Prisma.FieldEvidenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FieldEvidenceScalarFieldEnum | Prisma.FieldEvidenceScalarFieldEnum[];
};
export type FieldEvidenceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where?: Prisma.FieldEvidenceWhereInput;
    orderBy?: Prisma.FieldEvidenceOrderByWithRelationInput | Prisma.FieldEvidenceOrderByWithRelationInput[];
    cursor?: Prisma.FieldEvidenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FieldEvidenceScalarFieldEnum | Prisma.FieldEvidenceScalarFieldEnum[];
};
export type FieldEvidenceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where?: Prisma.FieldEvidenceWhereInput;
    orderBy?: Prisma.FieldEvidenceOrderByWithRelationInput | Prisma.FieldEvidenceOrderByWithRelationInput[];
    cursor?: Prisma.FieldEvidenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FieldEvidenceScalarFieldEnum | Prisma.FieldEvidenceScalarFieldEnum[];
};
export type FieldEvidenceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FieldEvidenceCreateInput, Prisma.FieldEvidenceUncheckedCreateInput>;
};
export type FieldEvidenceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FieldEvidenceCreateManyInput | Prisma.FieldEvidenceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FieldEvidenceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    data: Prisma.FieldEvidenceCreateManyInput | Prisma.FieldEvidenceCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FieldEvidenceIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FieldEvidenceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateInput, Prisma.FieldEvidenceUncheckedUpdateInput>;
    where: Prisma.FieldEvidenceWhereUniqueInput;
};
export type FieldEvidenceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateManyMutationInput, Prisma.FieldEvidenceUncheckedUpdateManyInput>;
    where?: Prisma.FieldEvidenceWhereInput;
    limit?: number;
};
export type FieldEvidenceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FieldEvidenceUpdateManyMutationInput, Prisma.FieldEvidenceUncheckedUpdateManyInput>;
    where?: Prisma.FieldEvidenceWhereInput;
    limit?: number;
    include?: Prisma.FieldEvidenceIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FieldEvidenceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where: Prisma.FieldEvidenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.FieldEvidenceCreateInput, Prisma.FieldEvidenceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FieldEvidenceUpdateInput, Prisma.FieldEvidenceUncheckedUpdateInput>;
};
export type FieldEvidenceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
    where: Prisma.FieldEvidenceWhereUniqueInput;
};
export type FieldEvidenceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldEvidenceWhereInput;
    limit?: number;
};
export type FieldEvidence$plantingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where?: Prisma.PlantingWhereInput;
};
export type FieldEvidenceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldEvidenceSelect<ExtArgs> | null;
    omit?: Prisma.FieldEvidenceOmit<ExtArgs> | null;
    include?: Prisma.FieldEvidenceInclude<ExtArgs> | null;
};
