import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DiagnosisModel = runtime.Types.Result.DefaultSelection<Prisma.$DiagnosisPayload>;
export type AggregateDiagnosis = {
    _count: DiagnosisCountAggregateOutputType | null;
    _avg: DiagnosisAvgAggregateOutputType | null;
    _sum: DiagnosisSumAggregateOutputType | null;
    _min: DiagnosisMinAggregateOutputType | null;
    _max: DiagnosisMaxAggregateOutputType | null;
};
export type DiagnosisAvgAggregateOutputType = {
    id: number | null;
    confidence: number | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type DiagnosisSumAggregateOutputType = {
    id: number | null;
    confidence: number | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type DiagnosisMinAggregateOutputType = {
    id: number | null;
    problemDescription: string | null;
    possibleCauses: string | null;
    differentialDiagnosis: string | null;
    missingInformation: string | null;
    confidence: number | null;
    requiresVisit: boolean | null;
    requiresLabAnalysis: boolean | null;
    status: string | null;
    createdAt: Date | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type DiagnosisMaxAggregateOutputType = {
    id: number | null;
    problemDescription: string | null;
    possibleCauses: string | null;
    differentialDiagnosis: string | null;
    missingInformation: string | null;
    confidence: number | null;
    requiresVisit: boolean | null;
    requiresLabAnalysis: boolean | null;
    status: string | null;
    createdAt: Date | null;
    parcelId: number | null;
    plantingId: number | null;
};
export type DiagnosisCountAggregateOutputType = {
    id: number;
    problemDescription: number;
    possibleCauses: number;
    differentialDiagnosis: number;
    missingInformation: number;
    confidence: number;
    requiresVisit: number;
    requiresLabAnalysis: number;
    status: number;
    createdAt: number;
    parcelId: number;
    plantingId: number;
    _all: number;
};
export type DiagnosisAvgAggregateInputType = {
    id?: true;
    confidence?: true;
    parcelId?: true;
    plantingId?: true;
};
export type DiagnosisSumAggregateInputType = {
    id?: true;
    confidence?: true;
    parcelId?: true;
    plantingId?: true;
};
export type DiagnosisMinAggregateInputType = {
    id?: true;
    problemDescription?: true;
    possibleCauses?: true;
    differentialDiagnosis?: true;
    missingInformation?: true;
    confidence?: true;
    requiresVisit?: true;
    requiresLabAnalysis?: true;
    status?: true;
    createdAt?: true;
    parcelId?: true;
    plantingId?: true;
};
export type DiagnosisMaxAggregateInputType = {
    id?: true;
    problemDescription?: true;
    possibleCauses?: true;
    differentialDiagnosis?: true;
    missingInformation?: true;
    confidence?: true;
    requiresVisit?: true;
    requiresLabAnalysis?: true;
    status?: true;
    createdAt?: true;
    parcelId?: true;
    plantingId?: true;
};
export type DiagnosisCountAggregateInputType = {
    id?: true;
    problemDescription?: true;
    possibleCauses?: true;
    differentialDiagnosis?: true;
    missingInformation?: true;
    confidence?: true;
    requiresVisit?: true;
    requiresLabAnalysis?: true;
    status?: true;
    createdAt?: true;
    parcelId?: true;
    plantingId?: true;
    _all?: true;
};
export type DiagnosisAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosisWhereInput;
    orderBy?: Prisma.DiagnosisOrderByWithRelationInput | Prisma.DiagnosisOrderByWithRelationInput[];
    cursor?: Prisma.DiagnosisWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DiagnosisCountAggregateInputType;
    _avg?: DiagnosisAvgAggregateInputType;
    _sum?: DiagnosisSumAggregateInputType;
    _min?: DiagnosisMinAggregateInputType;
    _max?: DiagnosisMaxAggregateInputType;
};
export type GetDiagnosisAggregateType<T extends DiagnosisAggregateArgs> = {
    [P in keyof T & keyof AggregateDiagnosis]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDiagnosis[P]> : Prisma.GetScalarType<T[P], AggregateDiagnosis[P]>;
};
export type DiagnosisGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosisWhereInput;
    orderBy?: Prisma.DiagnosisOrderByWithAggregationInput | Prisma.DiagnosisOrderByWithAggregationInput[];
    by: Prisma.DiagnosisScalarFieldEnum[] | Prisma.DiagnosisScalarFieldEnum;
    having?: Prisma.DiagnosisScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DiagnosisCountAggregateInputType | true;
    _avg?: DiagnosisAvgAggregateInputType;
    _sum?: DiagnosisSumAggregateInputType;
    _min?: DiagnosisMinAggregateInputType;
    _max?: DiagnosisMaxAggregateInputType;
};
export type DiagnosisGroupByOutputType = {
    id: number;
    problemDescription: string;
    possibleCauses: string | null;
    differentialDiagnosis: string | null;
    missingInformation: string | null;
    confidence: number | null;
    requiresVisit: boolean;
    requiresLabAnalysis: boolean;
    status: string;
    createdAt: Date;
    parcelId: number;
    plantingId: number | null;
    _count: DiagnosisCountAggregateOutputType | null;
    _avg: DiagnosisAvgAggregateOutputType | null;
    _sum: DiagnosisSumAggregateOutputType | null;
    _min: DiagnosisMinAggregateOutputType | null;
    _max: DiagnosisMaxAggregateOutputType | null;
};
export type GetDiagnosisGroupByPayload<T extends DiagnosisGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DiagnosisGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DiagnosisGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DiagnosisGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DiagnosisGroupByOutputType[P]>;
}>>;
export type DiagnosisWhereInput = {
    AND?: Prisma.DiagnosisWhereInput | Prisma.DiagnosisWhereInput[];
    OR?: Prisma.DiagnosisWhereInput[];
    NOT?: Prisma.DiagnosisWhereInput | Prisma.DiagnosisWhereInput[];
    id?: Prisma.IntFilter<"Diagnosis"> | number;
    problemDescription?: Prisma.StringFilter<"Diagnosis"> | string;
    possibleCauses?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    differentialDiagnosis?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    missingInformation?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    confidence?: Prisma.FloatNullableFilter<"Diagnosis"> | number | null;
    requiresVisit?: Prisma.BoolFilter<"Diagnosis"> | boolean;
    requiresLabAnalysis?: Prisma.BoolFilter<"Diagnosis"> | boolean;
    status?: Prisma.StringFilter<"Diagnosis"> | string;
    createdAt?: Prisma.DateTimeFilter<"Diagnosis"> | Date | string;
    parcelId?: Prisma.IntFilter<"Diagnosis"> | number;
    plantingId?: Prisma.IntNullableFilter<"Diagnosis"> | number | null;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
    planting?: Prisma.XOR<Prisma.PlantingNullableScalarRelationFilter, Prisma.PlantingWhereInput> | null;
    recommendations?: Prisma.RecommendationListRelationFilter;
};
export type DiagnosisOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    problemDescription?: Prisma.SortOrder;
    possibleCauses?: Prisma.SortOrderInput | Prisma.SortOrder;
    differentialDiagnosis?: Prisma.SortOrderInput | Prisma.SortOrder;
    missingInformation?: Prisma.SortOrderInput | Prisma.SortOrder;
    confidence?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiresVisit?: Prisma.SortOrder;
    requiresLabAnalysis?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrderInput | Prisma.SortOrder;
    parcel?: Prisma.ParcelOrderByWithRelationInput;
    planting?: Prisma.PlantingOrderByWithRelationInput;
    recommendations?: Prisma.RecommendationOrderByRelationAggregateInput;
};
export type DiagnosisWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.DiagnosisWhereInput | Prisma.DiagnosisWhereInput[];
    OR?: Prisma.DiagnosisWhereInput[];
    NOT?: Prisma.DiagnosisWhereInput | Prisma.DiagnosisWhereInput[];
    problemDescription?: Prisma.StringFilter<"Diagnosis"> | string;
    possibleCauses?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    differentialDiagnosis?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    missingInformation?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    confidence?: Prisma.FloatNullableFilter<"Diagnosis"> | number | null;
    requiresVisit?: Prisma.BoolFilter<"Diagnosis"> | boolean;
    requiresLabAnalysis?: Prisma.BoolFilter<"Diagnosis"> | boolean;
    status?: Prisma.StringFilter<"Diagnosis"> | string;
    createdAt?: Prisma.DateTimeFilter<"Diagnosis"> | Date | string;
    parcelId?: Prisma.IntFilter<"Diagnosis"> | number;
    plantingId?: Prisma.IntNullableFilter<"Diagnosis"> | number | null;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
    planting?: Prisma.XOR<Prisma.PlantingNullableScalarRelationFilter, Prisma.PlantingWhereInput> | null;
    recommendations?: Prisma.RecommendationListRelationFilter;
}, "id">;
export type DiagnosisOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    problemDescription?: Prisma.SortOrder;
    possibleCauses?: Prisma.SortOrderInput | Prisma.SortOrder;
    differentialDiagnosis?: Prisma.SortOrderInput | Prisma.SortOrder;
    missingInformation?: Prisma.SortOrderInput | Prisma.SortOrder;
    confidence?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiresVisit?: Prisma.SortOrder;
    requiresLabAnalysis?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DiagnosisCountOrderByAggregateInput;
    _avg?: Prisma.DiagnosisAvgOrderByAggregateInput;
    _max?: Prisma.DiagnosisMaxOrderByAggregateInput;
    _min?: Prisma.DiagnosisMinOrderByAggregateInput;
    _sum?: Prisma.DiagnosisSumOrderByAggregateInput;
};
export type DiagnosisScalarWhereWithAggregatesInput = {
    AND?: Prisma.DiagnosisScalarWhereWithAggregatesInput | Prisma.DiagnosisScalarWhereWithAggregatesInput[];
    OR?: Prisma.DiagnosisScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DiagnosisScalarWhereWithAggregatesInput | Prisma.DiagnosisScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Diagnosis"> | number;
    problemDescription?: Prisma.StringWithAggregatesFilter<"Diagnosis"> | string;
    possibleCauses?: Prisma.StringNullableWithAggregatesFilter<"Diagnosis"> | string | null;
    differentialDiagnosis?: Prisma.StringNullableWithAggregatesFilter<"Diagnosis"> | string | null;
    missingInformation?: Prisma.StringNullableWithAggregatesFilter<"Diagnosis"> | string | null;
    confidence?: Prisma.FloatNullableWithAggregatesFilter<"Diagnosis"> | number | null;
    requiresVisit?: Prisma.BoolWithAggregatesFilter<"Diagnosis"> | boolean;
    requiresLabAnalysis?: Prisma.BoolWithAggregatesFilter<"Diagnosis"> | boolean;
    status?: Prisma.StringWithAggregatesFilter<"Diagnosis"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Diagnosis"> | Date | string;
    parcelId?: Prisma.IntWithAggregatesFilter<"Diagnosis"> | number;
    plantingId?: Prisma.IntNullableWithAggregatesFilter<"Diagnosis"> | number | null;
};
export type DiagnosisCreateInput = {
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutDiagnosesInput;
    planting?: Prisma.PlantingCreateNestedOneWithoutDiagnosesInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutDiagnosisInput;
};
export type DiagnosisUncheckedCreateInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcelId: number;
    plantingId?: number | null;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutDiagnosisInput;
};
export type DiagnosisUpdateInput = {
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutDiagnosesNestedInput;
    planting?: Prisma.PlantingUpdateOneWithoutDiagnosesNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutDiagnosisNestedInput;
};
export type DiagnosisUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutDiagnosisNestedInput;
};
export type DiagnosisCreateManyInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcelId: number;
    plantingId?: number | null;
};
export type DiagnosisUpdateManyMutationInput = {
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DiagnosisUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DiagnosisListRelationFilter = {
    every?: Prisma.DiagnosisWhereInput;
    some?: Prisma.DiagnosisWhereInput;
    none?: Prisma.DiagnosisWhereInput;
};
export type DiagnosisOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DiagnosisCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    problemDescription?: Prisma.SortOrder;
    possibleCauses?: Prisma.SortOrder;
    differentialDiagnosis?: Prisma.SortOrder;
    missingInformation?: Prisma.SortOrder;
    confidence?: Prisma.SortOrder;
    requiresVisit?: Prisma.SortOrder;
    requiresLabAnalysis?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type DiagnosisAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    confidence?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type DiagnosisMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    problemDescription?: Prisma.SortOrder;
    possibleCauses?: Prisma.SortOrder;
    differentialDiagnosis?: Prisma.SortOrder;
    missingInformation?: Prisma.SortOrder;
    confidence?: Prisma.SortOrder;
    requiresVisit?: Prisma.SortOrder;
    requiresLabAnalysis?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type DiagnosisMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    problemDescription?: Prisma.SortOrder;
    possibleCauses?: Prisma.SortOrder;
    differentialDiagnosis?: Prisma.SortOrder;
    missingInformation?: Prisma.SortOrder;
    confidence?: Prisma.SortOrder;
    requiresVisit?: Prisma.SortOrder;
    requiresLabAnalysis?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type DiagnosisSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    confidence?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    plantingId?: Prisma.SortOrder;
};
export type DiagnosisNullableScalarRelationFilter = {
    is?: Prisma.DiagnosisWhereInput | null;
    isNot?: Prisma.DiagnosisWhereInput | null;
};
export type DiagnosisCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutParcelInput, Prisma.DiagnosisUncheckedCreateWithoutParcelInput> | Prisma.DiagnosisCreateWithoutParcelInput[] | Prisma.DiagnosisUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutParcelInput | Prisma.DiagnosisCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.DiagnosisCreateManyParcelInputEnvelope;
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
};
export type DiagnosisUncheckedCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutParcelInput, Prisma.DiagnosisUncheckedCreateWithoutParcelInput> | Prisma.DiagnosisCreateWithoutParcelInput[] | Prisma.DiagnosisUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutParcelInput | Prisma.DiagnosisCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.DiagnosisCreateManyParcelInputEnvelope;
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
};
export type DiagnosisUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutParcelInput, Prisma.DiagnosisUncheckedCreateWithoutParcelInput> | Prisma.DiagnosisCreateWithoutParcelInput[] | Prisma.DiagnosisUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutParcelInput | Prisma.DiagnosisCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.DiagnosisUpsertWithWhereUniqueWithoutParcelInput | Prisma.DiagnosisUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.DiagnosisCreateManyParcelInputEnvelope;
    set?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    disconnect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    delete?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    update?: Prisma.DiagnosisUpdateWithWhereUniqueWithoutParcelInput | Prisma.DiagnosisUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.DiagnosisUpdateManyWithWhereWithoutParcelInput | Prisma.DiagnosisUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.DiagnosisScalarWhereInput | Prisma.DiagnosisScalarWhereInput[];
};
export type DiagnosisUncheckedUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutParcelInput, Prisma.DiagnosisUncheckedCreateWithoutParcelInput> | Prisma.DiagnosisCreateWithoutParcelInput[] | Prisma.DiagnosisUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutParcelInput | Prisma.DiagnosisCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.DiagnosisUpsertWithWhereUniqueWithoutParcelInput | Prisma.DiagnosisUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.DiagnosisCreateManyParcelInputEnvelope;
    set?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    disconnect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    delete?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    update?: Prisma.DiagnosisUpdateWithWhereUniqueWithoutParcelInput | Prisma.DiagnosisUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.DiagnosisUpdateManyWithWhereWithoutParcelInput | Prisma.DiagnosisUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.DiagnosisScalarWhereInput | Prisma.DiagnosisScalarWhereInput[];
};
export type DiagnosisCreateNestedManyWithoutPlantingInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutPlantingInput, Prisma.DiagnosisUncheckedCreateWithoutPlantingInput> | Prisma.DiagnosisCreateWithoutPlantingInput[] | Prisma.DiagnosisUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutPlantingInput | Prisma.DiagnosisCreateOrConnectWithoutPlantingInput[];
    createMany?: Prisma.DiagnosisCreateManyPlantingInputEnvelope;
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
};
export type DiagnosisUncheckedCreateNestedManyWithoutPlantingInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutPlantingInput, Prisma.DiagnosisUncheckedCreateWithoutPlantingInput> | Prisma.DiagnosisCreateWithoutPlantingInput[] | Prisma.DiagnosisUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutPlantingInput | Prisma.DiagnosisCreateOrConnectWithoutPlantingInput[];
    createMany?: Prisma.DiagnosisCreateManyPlantingInputEnvelope;
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
};
export type DiagnosisUpdateManyWithoutPlantingNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutPlantingInput, Prisma.DiagnosisUncheckedCreateWithoutPlantingInput> | Prisma.DiagnosisCreateWithoutPlantingInput[] | Prisma.DiagnosisUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutPlantingInput | Prisma.DiagnosisCreateOrConnectWithoutPlantingInput[];
    upsert?: Prisma.DiagnosisUpsertWithWhereUniqueWithoutPlantingInput | Prisma.DiagnosisUpsertWithWhereUniqueWithoutPlantingInput[];
    createMany?: Prisma.DiagnosisCreateManyPlantingInputEnvelope;
    set?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    disconnect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    delete?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    update?: Prisma.DiagnosisUpdateWithWhereUniqueWithoutPlantingInput | Prisma.DiagnosisUpdateWithWhereUniqueWithoutPlantingInput[];
    updateMany?: Prisma.DiagnosisUpdateManyWithWhereWithoutPlantingInput | Prisma.DiagnosisUpdateManyWithWhereWithoutPlantingInput[];
    deleteMany?: Prisma.DiagnosisScalarWhereInput | Prisma.DiagnosisScalarWhereInput[];
};
export type DiagnosisUncheckedUpdateManyWithoutPlantingNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutPlantingInput, Prisma.DiagnosisUncheckedCreateWithoutPlantingInput> | Prisma.DiagnosisCreateWithoutPlantingInput[] | Prisma.DiagnosisUncheckedCreateWithoutPlantingInput[];
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutPlantingInput | Prisma.DiagnosisCreateOrConnectWithoutPlantingInput[];
    upsert?: Prisma.DiagnosisUpsertWithWhereUniqueWithoutPlantingInput | Prisma.DiagnosisUpsertWithWhereUniqueWithoutPlantingInput[];
    createMany?: Prisma.DiagnosisCreateManyPlantingInputEnvelope;
    set?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    disconnect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    delete?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    connect?: Prisma.DiagnosisWhereUniqueInput | Prisma.DiagnosisWhereUniqueInput[];
    update?: Prisma.DiagnosisUpdateWithWhereUniqueWithoutPlantingInput | Prisma.DiagnosisUpdateWithWhereUniqueWithoutPlantingInput[];
    updateMany?: Prisma.DiagnosisUpdateManyWithWhereWithoutPlantingInput | Prisma.DiagnosisUpdateManyWithWhereWithoutPlantingInput[];
    deleteMany?: Prisma.DiagnosisScalarWhereInput | Prisma.DiagnosisScalarWhereInput[];
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type DiagnosisCreateNestedOneWithoutRecommendationsInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutRecommendationsInput, Prisma.DiagnosisUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutRecommendationsInput;
    connect?: Prisma.DiagnosisWhereUniqueInput;
};
export type DiagnosisUpdateOneWithoutRecommendationsNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosisCreateWithoutRecommendationsInput, Prisma.DiagnosisUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.DiagnosisCreateOrConnectWithoutRecommendationsInput;
    upsert?: Prisma.DiagnosisUpsertWithoutRecommendationsInput;
    disconnect?: Prisma.DiagnosisWhereInput | boolean;
    delete?: Prisma.DiagnosisWhereInput | boolean;
    connect?: Prisma.DiagnosisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DiagnosisUpdateToOneWithWhereWithoutRecommendationsInput, Prisma.DiagnosisUpdateWithoutRecommendationsInput>, Prisma.DiagnosisUncheckedUpdateWithoutRecommendationsInput>;
};
export type DiagnosisCreateWithoutParcelInput = {
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    planting?: Prisma.PlantingCreateNestedOneWithoutDiagnosesInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutDiagnosisInput;
};
export type DiagnosisUncheckedCreateWithoutParcelInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    plantingId?: number | null;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutDiagnosisInput;
};
export type DiagnosisCreateOrConnectWithoutParcelInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosisCreateWithoutParcelInput, Prisma.DiagnosisUncheckedCreateWithoutParcelInput>;
};
export type DiagnosisCreateManyParcelInputEnvelope = {
    data: Prisma.DiagnosisCreateManyParcelInput | Prisma.DiagnosisCreateManyParcelInput[];
    skipDuplicates?: boolean;
};
export type DiagnosisUpsertWithWhereUniqueWithoutParcelInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    update: Prisma.XOR<Prisma.DiagnosisUpdateWithoutParcelInput, Prisma.DiagnosisUncheckedUpdateWithoutParcelInput>;
    create: Prisma.XOR<Prisma.DiagnosisCreateWithoutParcelInput, Prisma.DiagnosisUncheckedCreateWithoutParcelInput>;
};
export type DiagnosisUpdateWithWhereUniqueWithoutParcelInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    data: Prisma.XOR<Prisma.DiagnosisUpdateWithoutParcelInput, Prisma.DiagnosisUncheckedUpdateWithoutParcelInput>;
};
export type DiagnosisUpdateManyWithWhereWithoutParcelInput = {
    where: Prisma.DiagnosisScalarWhereInput;
    data: Prisma.XOR<Prisma.DiagnosisUpdateManyMutationInput, Prisma.DiagnosisUncheckedUpdateManyWithoutParcelInput>;
};
export type DiagnosisScalarWhereInput = {
    AND?: Prisma.DiagnosisScalarWhereInput | Prisma.DiagnosisScalarWhereInput[];
    OR?: Prisma.DiagnosisScalarWhereInput[];
    NOT?: Prisma.DiagnosisScalarWhereInput | Prisma.DiagnosisScalarWhereInput[];
    id?: Prisma.IntFilter<"Diagnosis"> | number;
    problemDescription?: Prisma.StringFilter<"Diagnosis"> | string;
    possibleCauses?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    differentialDiagnosis?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    missingInformation?: Prisma.StringNullableFilter<"Diagnosis"> | string | null;
    confidence?: Prisma.FloatNullableFilter<"Diagnosis"> | number | null;
    requiresVisit?: Prisma.BoolFilter<"Diagnosis"> | boolean;
    requiresLabAnalysis?: Prisma.BoolFilter<"Diagnosis"> | boolean;
    status?: Prisma.StringFilter<"Diagnosis"> | string;
    createdAt?: Prisma.DateTimeFilter<"Diagnosis"> | Date | string;
    parcelId?: Prisma.IntFilter<"Diagnosis"> | number;
    plantingId?: Prisma.IntNullableFilter<"Diagnosis"> | number | null;
};
export type DiagnosisCreateWithoutPlantingInput = {
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutDiagnosesInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutDiagnosisInput;
};
export type DiagnosisUncheckedCreateWithoutPlantingInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcelId: number;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutDiagnosisInput;
};
export type DiagnosisCreateOrConnectWithoutPlantingInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosisCreateWithoutPlantingInput, Prisma.DiagnosisUncheckedCreateWithoutPlantingInput>;
};
export type DiagnosisCreateManyPlantingInputEnvelope = {
    data: Prisma.DiagnosisCreateManyPlantingInput | Prisma.DiagnosisCreateManyPlantingInput[];
    skipDuplicates?: boolean;
};
export type DiagnosisUpsertWithWhereUniqueWithoutPlantingInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    update: Prisma.XOR<Prisma.DiagnosisUpdateWithoutPlantingInput, Prisma.DiagnosisUncheckedUpdateWithoutPlantingInput>;
    create: Prisma.XOR<Prisma.DiagnosisCreateWithoutPlantingInput, Prisma.DiagnosisUncheckedCreateWithoutPlantingInput>;
};
export type DiagnosisUpdateWithWhereUniqueWithoutPlantingInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    data: Prisma.XOR<Prisma.DiagnosisUpdateWithoutPlantingInput, Prisma.DiagnosisUncheckedUpdateWithoutPlantingInput>;
};
export type DiagnosisUpdateManyWithWhereWithoutPlantingInput = {
    where: Prisma.DiagnosisScalarWhereInput;
    data: Prisma.XOR<Prisma.DiagnosisUpdateManyMutationInput, Prisma.DiagnosisUncheckedUpdateManyWithoutPlantingInput>;
};
export type DiagnosisCreateWithoutRecommendationsInput = {
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutDiagnosesInput;
    planting?: Prisma.PlantingCreateNestedOneWithoutDiagnosesInput;
};
export type DiagnosisUncheckedCreateWithoutRecommendationsInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcelId: number;
    plantingId?: number | null;
};
export type DiagnosisCreateOrConnectWithoutRecommendationsInput = {
    where: Prisma.DiagnosisWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosisCreateWithoutRecommendationsInput, Prisma.DiagnosisUncheckedCreateWithoutRecommendationsInput>;
};
export type DiagnosisUpsertWithoutRecommendationsInput = {
    update: Prisma.XOR<Prisma.DiagnosisUpdateWithoutRecommendationsInput, Prisma.DiagnosisUncheckedUpdateWithoutRecommendationsInput>;
    create: Prisma.XOR<Prisma.DiagnosisCreateWithoutRecommendationsInput, Prisma.DiagnosisUncheckedCreateWithoutRecommendationsInput>;
    where?: Prisma.DiagnosisWhereInput;
};
export type DiagnosisUpdateToOneWithWhereWithoutRecommendationsInput = {
    where?: Prisma.DiagnosisWhereInput;
    data: Prisma.XOR<Prisma.DiagnosisUpdateWithoutRecommendationsInput, Prisma.DiagnosisUncheckedUpdateWithoutRecommendationsInput>;
};
export type DiagnosisUpdateWithoutRecommendationsInput = {
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutDiagnosesNestedInput;
    planting?: Prisma.PlantingUpdateOneWithoutDiagnosesNestedInput;
};
export type DiagnosisUncheckedUpdateWithoutRecommendationsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DiagnosisCreateManyParcelInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    plantingId?: number | null;
};
export type DiagnosisUpdateWithoutParcelInput = {
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    planting?: Prisma.PlantingUpdateOneWithoutDiagnosesNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutDiagnosisNestedInput;
};
export type DiagnosisUncheckedUpdateWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutDiagnosisNestedInput;
};
export type DiagnosisUncheckedUpdateManyWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plantingId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DiagnosisCreateManyPlantingInput = {
    id?: number;
    problemDescription: string;
    possibleCauses?: string | null;
    differentialDiagnosis?: string | null;
    missingInformation?: string | null;
    confidence?: number | null;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: string;
    createdAt?: Date | string;
    parcelId: number;
};
export type DiagnosisUpdateWithoutPlantingInput = {
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutDiagnosesNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutDiagnosisNestedInput;
};
export type DiagnosisUncheckedUpdateWithoutPlantingInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutDiagnosisNestedInput;
};
export type DiagnosisUncheckedUpdateManyWithoutPlantingInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    problemDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    possibleCauses?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    differentialDiagnosis?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    missingInformation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    confidence?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    requiresVisit?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresLabAnalysis?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DiagnosisCountOutputType = {
    recommendations: number;
};
export type DiagnosisCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    recommendations?: boolean | DiagnosisCountOutputTypeCountRecommendationsArgs;
};
export type DiagnosisCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisCountOutputTypeSelect<ExtArgs> | null;
};
export type DiagnosisCountOutputTypeCountRecommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecommendationWhereInput;
};
export type DiagnosisSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    problemDescription?: boolean;
    possibleCauses?: boolean;
    differentialDiagnosis?: boolean;
    missingInformation?: boolean;
    confidence?: boolean;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.Diagnosis$plantingArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Diagnosis$recommendationsArgs<ExtArgs>;
    _count?: boolean | Prisma.DiagnosisCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["diagnosis"]>;
export type DiagnosisSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    problemDescription?: boolean;
    possibleCauses?: boolean;
    differentialDiagnosis?: boolean;
    missingInformation?: boolean;
    confidence?: boolean;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.Diagnosis$plantingArgs<ExtArgs>;
}, ExtArgs["result"]["diagnosis"]>;
export type DiagnosisSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    problemDescription?: boolean;
    possibleCauses?: boolean;
    differentialDiagnosis?: boolean;
    missingInformation?: boolean;
    confidence?: boolean;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.Diagnosis$plantingArgs<ExtArgs>;
}, ExtArgs["result"]["diagnosis"]>;
export type DiagnosisSelectScalar = {
    id?: boolean;
    problemDescription?: boolean;
    possibleCauses?: boolean;
    differentialDiagnosis?: boolean;
    missingInformation?: boolean;
    confidence?: boolean;
    requiresVisit?: boolean;
    requiresLabAnalysis?: boolean;
    status?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    plantingId?: boolean;
};
export type DiagnosisOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "problemDescription" | "possibleCauses" | "differentialDiagnosis" | "missingInformation" | "confidence" | "requiresVisit" | "requiresLabAnalysis" | "status" | "createdAt" | "parcelId" | "plantingId", ExtArgs["result"]["diagnosis"]>;
export type DiagnosisInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.Diagnosis$plantingArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Diagnosis$recommendationsArgs<ExtArgs>;
    _count?: boolean | Prisma.DiagnosisCountOutputTypeDefaultArgs<ExtArgs>;
};
export type DiagnosisIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.Diagnosis$plantingArgs<ExtArgs>;
};
export type DiagnosisIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    planting?: boolean | Prisma.Diagnosis$plantingArgs<ExtArgs>;
};
export type $DiagnosisPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Diagnosis";
    objects: {
        parcel: Prisma.$ParcelPayload<ExtArgs>;
        planting: Prisma.$PlantingPayload<ExtArgs> | null;
        recommendations: Prisma.$RecommendationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        problemDescription: string;
        possibleCauses: string | null;
        differentialDiagnosis: string | null;
        missingInformation: string | null;
        confidence: number | null;
        requiresVisit: boolean;
        requiresLabAnalysis: boolean;
        status: string;
        createdAt: Date;
        parcelId: number;
        plantingId: number | null;
    }, ExtArgs["result"]["diagnosis"]>;
    composites: {};
};
export type DiagnosisGetPayload<S extends boolean | null | undefined | DiagnosisDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload, S>;
export type DiagnosisCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DiagnosisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DiagnosisCountAggregateInputType | true;
};
export interface DiagnosisDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Diagnosis'];
        meta: {
            name: 'Diagnosis';
        };
    };
    findUnique<T extends DiagnosisFindUniqueArgs>(args: Prisma.SelectSubset<T, DiagnosisFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DiagnosisFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DiagnosisFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DiagnosisFindFirstArgs>(args?: Prisma.SelectSubset<T, DiagnosisFindFirstArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DiagnosisFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DiagnosisFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DiagnosisFindManyArgs>(args?: Prisma.SelectSubset<T, DiagnosisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DiagnosisCreateArgs>(args: Prisma.SelectSubset<T, DiagnosisCreateArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DiagnosisCreateManyArgs>(args?: Prisma.SelectSubset<T, DiagnosisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DiagnosisCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DiagnosisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DiagnosisDeleteArgs>(args: Prisma.SelectSubset<T, DiagnosisDeleteArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DiagnosisUpdateArgs>(args: Prisma.SelectSubset<T, DiagnosisUpdateArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DiagnosisDeleteManyArgs>(args?: Prisma.SelectSubset<T, DiagnosisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DiagnosisUpdateManyArgs>(args: Prisma.SelectSubset<T, DiagnosisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DiagnosisUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DiagnosisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DiagnosisUpsertArgs>(args: Prisma.SelectSubset<T, DiagnosisUpsertArgs<ExtArgs>>): Prisma.Prisma__DiagnosisClient<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DiagnosisCountArgs>(args?: Prisma.Subset<T, DiagnosisCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DiagnosisCountAggregateOutputType> : number>;
    aggregate<T extends DiagnosisAggregateArgs>(args: Prisma.Subset<T, DiagnosisAggregateArgs>): Prisma.PrismaPromise<GetDiagnosisAggregateType<T>>;
    groupBy<T extends DiagnosisGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DiagnosisGroupByArgs['orderBy'];
    } : {
        orderBy?: DiagnosisGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DiagnosisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDiagnosisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DiagnosisFieldRefs;
}
export interface Prisma__DiagnosisClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    parcel<T extends Prisma.ParcelDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ParcelDefaultArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    planting<T extends Prisma.Diagnosis$plantingArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Diagnosis$plantingArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    recommendations<T extends Prisma.Diagnosis$recommendationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Diagnosis$recommendationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecommendationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DiagnosisFieldRefs {
    readonly id: Prisma.FieldRef<"Diagnosis", 'Int'>;
    readonly problemDescription: Prisma.FieldRef<"Diagnosis", 'String'>;
    readonly possibleCauses: Prisma.FieldRef<"Diagnosis", 'String'>;
    readonly differentialDiagnosis: Prisma.FieldRef<"Diagnosis", 'String'>;
    readonly missingInformation: Prisma.FieldRef<"Diagnosis", 'String'>;
    readonly confidence: Prisma.FieldRef<"Diagnosis", 'Float'>;
    readonly requiresVisit: Prisma.FieldRef<"Diagnosis", 'Boolean'>;
    readonly requiresLabAnalysis: Prisma.FieldRef<"Diagnosis", 'Boolean'>;
    readonly status: Prisma.FieldRef<"Diagnosis", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Diagnosis", 'DateTime'>;
    readonly parcelId: Prisma.FieldRef<"Diagnosis", 'Int'>;
    readonly plantingId: Prisma.FieldRef<"Diagnosis", 'Int'>;
}
export type DiagnosisFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where: Prisma.DiagnosisWhereUniqueInput;
};
export type DiagnosisFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where: Prisma.DiagnosisWhereUniqueInput;
};
export type DiagnosisFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where?: Prisma.DiagnosisWhereInput;
    orderBy?: Prisma.DiagnosisOrderByWithRelationInput | Prisma.DiagnosisOrderByWithRelationInput[];
    cursor?: Prisma.DiagnosisWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DiagnosisScalarFieldEnum | Prisma.DiagnosisScalarFieldEnum[];
};
export type DiagnosisFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where?: Prisma.DiagnosisWhereInput;
    orderBy?: Prisma.DiagnosisOrderByWithRelationInput | Prisma.DiagnosisOrderByWithRelationInput[];
    cursor?: Prisma.DiagnosisWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DiagnosisScalarFieldEnum | Prisma.DiagnosisScalarFieldEnum[];
};
export type DiagnosisFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where?: Prisma.DiagnosisWhereInput;
    orderBy?: Prisma.DiagnosisOrderByWithRelationInput | Prisma.DiagnosisOrderByWithRelationInput[];
    cursor?: Prisma.DiagnosisWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DiagnosisScalarFieldEnum | Prisma.DiagnosisScalarFieldEnum[];
};
export type DiagnosisCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DiagnosisCreateInput, Prisma.DiagnosisUncheckedCreateInput>;
};
export type DiagnosisCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DiagnosisCreateManyInput | Prisma.DiagnosisCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DiagnosisCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    data: Prisma.DiagnosisCreateManyInput | Prisma.DiagnosisCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DiagnosisIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DiagnosisUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DiagnosisUpdateInput, Prisma.DiagnosisUncheckedUpdateInput>;
    where: Prisma.DiagnosisWhereUniqueInput;
};
export type DiagnosisUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DiagnosisUpdateManyMutationInput, Prisma.DiagnosisUncheckedUpdateManyInput>;
    where?: Prisma.DiagnosisWhereInput;
    limit?: number;
};
export type DiagnosisUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DiagnosisUpdateManyMutationInput, Prisma.DiagnosisUncheckedUpdateManyInput>;
    where?: Prisma.DiagnosisWhereInput;
    limit?: number;
    include?: Prisma.DiagnosisIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DiagnosisUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where: Prisma.DiagnosisWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosisCreateInput, Prisma.DiagnosisUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DiagnosisUpdateInput, Prisma.DiagnosisUncheckedUpdateInput>;
};
export type DiagnosisDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
    where: Prisma.DiagnosisWhereUniqueInput;
};
export type DiagnosisDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosisWhereInput;
    limit?: number;
};
export type Diagnosis$plantingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where?: Prisma.PlantingWhereInput;
};
export type Diagnosis$recommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecommendationSelect<ExtArgs> | null;
    omit?: Prisma.RecommendationOmit<ExtArgs> | null;
    include?: Prisma.RecommendationInclude<ExtArgs> | null;
    where?: Prisma.RecommendationWhereInput;
    orderBy?: Prisma.RecommendationOrderByWithRelationInput | Prisma.RecommendationOrderByWithRelationInput[];
    cursor?: Prisma.RecommendationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RecommendationScalarFieldEnum | Prisma.RecommendationScalarFieldEnum[];
};
export type DiagnosisDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DiagnosisSelect<ExtArgs> | null;
    omit?: Prisma.DiagnosisOmit<ExtArgs> | null;
    include?: Prisma.DiagnosisInclude<ExtArgs> | null;
};
