import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PlantingModel = runtime.Types.Result.DefaultSelection<Prisma.$PlantingPayload>;
export type AggregatePlanting = {
    _count: PlantingCountAggregateOutputType | null;
    _avg: PlantingAvgAggregateOutputType | null;
    _sum: PlantingSumAggregateOutputType | null;
    _min: PlantingMinAggregateOutputType | null;
    _max: PlantingMaxAggregateOutputType | null;
};
export type PlantingAvgAggregateOutputType = {
    id: number | null;
    parcelId: number | null;
};
export type PlantingSumAggregateOutputType = {
    id: number | null;
    parcelId: number | null;
};
export type PlantingMinAggregateOutputType = {
    id: number | null;
    crop: string | null;
    variety: string | null;
    plantingDate: Date | null;
    phenologicalStage: string | null;
    createdAt: Date | null;
    parcelId: number | null;
};
export type PlantingMaxAggregateOutputType = {
    id: number | null;
    crop: string | null;
    variety: string | null;
    plantingDate: Date | null;
    phenologicalStage: string | null;
    createdAt: Date | null;
    parcelId: number | null;
};
export type PlantingCountAggregateOutputType = {
    id: number;
    crop: number;
    variety: number;
    plantingDate: number;
    phenologicalStage: number;
    createdAt: number;
    parcelId: number;
    _all: number;
};
export type PlantingAvgAggregateInputType = {
    id?: true;
    parcelId?: true;
};
export type PlantingSumAggregateInputType = {
    id?: true;
    parcelId?: true;
};
export type PlantingMinAggregateInputType = {
    id?: true;
    crop?: true;
    variety?: true;
    plantingDate?: true;
    phenologicalStage?: true;
    createdAt?: true;
    parcelId?: true;
};
export type PlantingMaxAggregateInputType = {
    id?: true;
    crop?: true;
    variety?: true;
    plantingDate?: true;
    phenologicalStage?: true;
    createdAt?: true;
    parcelId?: true;
};
export type PlantingCountAggregateInputType = {
    id?: true;
    crop?: true;
    variety?: true;
    plantingDate?: true;
    phenologicalStage?: true;
    createdAt?: true;
    parcelId?: true;
    _all?: true;
};
export type PlantingAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlantingWhereInput;
    orderBy?: Prisma.PlantingOrderByWithRelationInput | Prisma.PlantingOrderByWithRelationInput[];
    cursor?: Prisma.PlantingWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PlantingCountAggregateInputType;
    _avg?: PlantingAvgAggregateInputType;
    _sum?: PlantingSumAggregateInputType;
    _min?: PlantingMinAggregateInputType;
    _max?: PlantingMaxAggregateInputType;
};
export type GetPlantingAggregateType<T extends PlantingAggregateArgs> = {
    [P in keyof T & keyof AggregatePlanting]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePlanting[P]> : Prisma.GetScalarType<T[P], AggregatePlanting[P]>;
};
export type PlantingGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlantingWhereInput;
    orderBy?: Prisma.PlantingOrderByWithAggregationInput | Prisma.PlantingOrderByWithAggregationInput[];
    by: Prisma.PlantingScalarFieldEnum[] | Prisma.PlantingScalarFieldEnum;
    having?: Prisma.PlantingScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PlantingCountAggregateInputType | true;
    _avg?: PlantingAvgAggregateInputType;
    _sum?: PlantingSumAggregateInputType;
    _min?: PlantingMinAggregateInputType;
    _max?: PlantingMaxAggregateInputType;
};
export type PlantingGroupByOutputType = {
    id: number;
    crop: string;
    variety: string | null;
    plantingDate: Date | null;
    phenologicalStage: string | null;
    createdAt: Date;
    parcelId: number;
    _count: PlantingCountAggregateOutputType | null;
    _avg: PlantingAvgAggregateOutputType | null;
    _sum: PlantingSumAggregateOutputType | null;
    _min: PlantingMinAggregateOutputType | null;
    _max: PlantingMaxAggregateOutputType | null;
};
export type GetPlantingGroupByPayload<T extends PlantingGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PlantingGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PlantingGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PlantingGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PlantingGroupByOutputType[P]>;
}>>;
export type PlantingWhereInput = {
    AND?: Prisma.PlantingWhereInput | Prisma.PlantingWhereInput[];
    OR?: Prisma.PlantingWhereInput[];
    NOT?: Prisma.PlantingWhereInput | Prisma.PlantingWhereInput[];
    id?: Prisma.IntFilter<"Planting"> | number;
    crop?: Prisma.StringFilter<"Planting"> | string;
    variety?: Prisma.StringNullableFilter<"Planting"> | string | null;
    plantingDate?: Prisma.DateTimeNullableFilter<"Planting"> | Date | string | null;
    phenologicalStage?: Prisma.StringNullableFilter<"Planting"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Planting"> | Date | string;
    parcelId?: Prisma.IntFilter<"Planting"> | number;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
    evidences?: Prisma.FieldEvidenceListRelationFilter;
    diagnoses?: Prisma.DiagnosisListRelationFilter;
    recommendations?: Prisma.RecommendationListRelationFilter;
    applications?: Prisma.ApplicationListRelationFilter;
};
export type PlantingOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    crop?: Prisma.SortOrder;
    variety?: Prisma.SortOrderInput | Prisma.SortOrder;
    plantingDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    phenologicalStage?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    parcel?: Prisma.ParcelOrderByWithRelationInput;
    evidences?: Prisma.FieldEvidenceOrderByRelationAggregateInput;
    diagnoses?: Prisma.DiagnosisOrderByRelationAggregateInput;
    recommendations?: Prisma.RecommendationOrderByRelationAggregateInput;
    applications?: Prisma.ApplicationOrderByRelationAggregateInput;
};
export type PlantingWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.PlantingWhereInput | Prisma.PlantingWhereInput[];
    OR?: Prisma.PlantingWhereInput[];
    NOT?: Prisma.PlantingWhereInput | Prisma.PlantingWhereInput[];
    crop?: Prisma.StringFilter<"Planting"> | string;
    variety?: Prisma.StringNullableFilter<"Planting"> | string | null;
    plantingDate?: Prisma.DateTimeNullableFilter<"Planting"> | Date | string | null;
    phenologicalStage?: Prisma.StringNullableFilter<"Planting"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Planting"> | Date | string;
    parcelId?: Prisma.IntFilter<"Planting"> | number;
    parcel?: Prisma.XOR<Prisma.ParcelScalarRelationFilter, Prisma.ParcelWhereInput>;
    evidences?: Prisma.FieldEvidenceListRelationFilter;
    diagnoses?: Prisma.DiagnosisListRelationFilter;
    recommendations?: Prisma.RecommendationListRelationFilter;
    applications?: Prisma.ApplicationListRelationFilter;
}, "id">;
export type PlantingOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    crop?: Prisma.SortOrder;
    variety?: Prisma.SortOrderInput | Prisma.SortOrder;
    plantingDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    phenologicalStage?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
    _count?: Prisma.PlantingCountOrderByAggregateInput;
    _avg?: Prisma.PlantingAvgOrderByAggregateInput;
    _max?: Prisma.PlantingMaxOrderByAggregateInput;
    _min?: Prisma.PlantingMinOrderByAggregateInput;
    _sum?: Prisma.PlantingSumOrderByAggregateInput;
};
export type PlantingScalarWhereWithAggregatesInput = {
    AND?: Prisma.PlantingScalarWhereWithAggregatesInput | Prisma.PlantingScalarWhereWithAggregatesInput[];
    OR?: Prisma.PlantingScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PlantingScalarWhereWithAggregatesInput | Prisma.PlantingScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Planting"> | number;
    crop?: Prisma.StringWithAggregatesFilter<"Planting"> | string;
    variety?: Prisma.StringNullableWithAggregatesFilter<"Planting"> | string | null;
    plantingDate?: Prisma.DateTimeNullableWithAggregatesFilter<"Planting"> | Date | string | null;
    phenologicalStage?: Prisma.StringNullableWithAggregatesFilter<"Planting"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Planting"> | Date | string;
    parcelId?: Prisma.IntWithAggregatesFilter<"Planting"> | number;
};
export type PlantingCreateInput = {
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutPlantingsInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutPlantingInput;
};
export type PlantingUncheckedCreateInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcelId: number;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutPlantingInput;
};
export type PlantingUpdateInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutPlantingsNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutPlantingNestedInput;
};
export type PlantingCreateManyInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcelId: number;
};
export type PlantingUpdateManyMutationInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlantingUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PlantingListRelationFilter = {
    every?: Prisma.PlantingWhereInput;
    some?: Prisma.PlantingWhereInput;
    none?: Prisma.PlantingWhereInput;
};
export type PlantingOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PlantingCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    crop?: Prisma.SortOrder;
    variety?: Prisma.SortOrder;
    plantingDate?: Prisma.SortOrder;
    phenologicalStage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type PlantingAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type PlantingMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    crop?: Prisma.SortOrder;
    variety?: Prisma.SortOrder;
    plantingDate?: Prisma.SortOrder;
    phenologicalStage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type PlantingMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    crop?: Prisma.SortOrder;
    variety?: Prisma.SortOrder;
    plantingDate?: Prisma.SortOrder;
    phenologicalStage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type PlantingSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    parcelId?: Prisma.SortOrder;
};
export type PlantingNullableScalarRelationFilter = {
    is?: Prisma.PlantingWhereInput | null;
    isNot?: Prisma.PlantingWhereInput | null;
};
export type PlantingCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutParcelInput, Prisma.PlantingUncheckedCreateWithoutParcelInput> | Prisma.PlantingCreateWithoutParcelInput[] | Prisma.PlantingUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutParcelInput | Prisma.PlantingCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.PlantingCreateManyParcelInputEnvelope;
    connect?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
};
export type PlantingUncheckedCreateNestedManyWithoutParcelInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutParcelInput, Prisma.PlantingUncheckedCreateWithoutParcelInput> | Prisma.PlantingCreateWithoutParcelInput[] | Prisma.PlantingUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutParcelInput | Prisma.PlantingCreateOrConnectWithoutParcelInput[];
    createMany?: Prisma.PlantingCreateManyParcelInputEnvelope;
    connect?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
};
export type PlantingUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutParcelInput, Prisma.PlantingUncheckedCreateWithoutParcelInput> | Prisma.PlantingCreateWithoutParcelInput[] | Prisma.PlantingUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutParcelInput | Prisma.PlantingCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.PlantingUpsertWithWhereUniqueWithoutParcelInput | Prisma.PlantingUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.PlantingCreateManyParcelInputEnvelope;
    set?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    disconnect?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    delete?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    connect?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    update?: Prisma.PlantingUpdateWithWhereUniqueWithoutParcelInput | Prisma.PlantingUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.PlantingUpdateManyWithWhereWithoutParcelInput | Prisma.PlantingUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.PlantingScalarWhereInput | Prisma.PlantingScalarWhereInput[];
};
export type PlantingUncheckedUpdateManyWithoutParcelNestedInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutParcelInput, Prisma.PlantingUncheckedCreateWithoutParcelInput> | Prisma.PlantingCreateWithoutParcelInput[] | Prisma.PlantingUncheckedCreateWithoutParcelInput[];
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutParcelInput | Prisma.PlantingCreateOrConnectWithoutParcelInput[];
    upsert?: Prisma.PlantingUpsertWithWhereUniqueWithoutParcelInput | Prisma.PlantingUpsertWithWhereUniqueWithoutParcelInput[];
    createMany?: Prisma.PlantingCreateManyParcelInputEnvelope;
    set?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    disconnect?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    delete?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    connect?: Prisma.PlantingWhereUniqueInput | Prisma.PlantingWhereUniqueInput[];
    update?: Prisma.PlantingUpdateWithWhereUniqueWithoutParcelInput | Prisma.PlantingUpdateWithWhereUniqueWithoutParcelInput[];
    updateMany?: Prisma.PlantingUpdateManyWithWhereWithoutParcelInput | Prisma.PlantingUpdateManyWithWhereWithoutParcelInput[];
    deleteMany?: Prisma.PlantingScalarWhereInput | Prisma.PlantingScalarWhereInput[];
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type PlantingCreateNestedOneWithoutEvidencesInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutEvidencesInput, Prisma.PlantingUncheckedCreateWithoutEvidencesInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutEvidencesInput;
    connect?: Prisma.PlantingWhereUniqueInput;
};
export type PlantingUpdateOneWithoutEvidencesNestedInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutEvidencesInput, Prisma.PlantingUncheckedCreateWithoutEvidencesInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutEvidencesInput;
    upsert?: Prisma.PlantingUpsertWithoutEvidencesInput;
    disconnect?: Prisma.PlantingWhereInput | boolean;
    delete?: Prisma.PlantingWhereInput | boolean;
    connect?: Prisma.PlantingWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlantingUpdateToOneWithWhereWithoutEvidencesInput, Prisma.PlantingUpdateWithoutEvidencesInput>, Prisma.PlantingUncheckedUpdateWithoutEvidencesInput>;
};
export type PlantingCreateNestedOneWithoutDiagnosesInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutDiagnosesInput, Prisma.PlantingUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutDiagnosesInput;
    connect?: Prisma.PlantingWhereUniqueInput;
};
export type PlantingUpdateOneWithoutDiagnosesNestedInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutDiagnosesInput, Prisma.PlantingUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutDiagnosesInput;
    upsert?: Prisma.PlantingUpsertWithoutDiagnosesInput;
    disconnect?: Prisma.PlantingWhereInput | boolean;
    delete?: Prisma.PlantingWhereInput | boolean;
    connect?: Prisma.PlantingWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlantingUpdateToOneWithWhereWithoutDiagnosesInput, Prisma.PlantingUpdateWithoutDiagnosesInput>, Prisma.PlantingUncheckedUpdateWithoutDiagnosesInput>;
};
export type PlantingCreateNestedOneWithoutRecommendationsInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutRecommendationsInput, Prisma.PlantingUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutRecommendationsInput;
    connect?: Prisma.PlantingWhereUniqueInput;
};
export type PlantingUpdateOneWithoutRecommendationsNestedInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutRecommendationsInput, Prisma.PlantingUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutRecommendationsInput;
    upsert?: Prisma.PlantingUpsertWithoutRecommendationsInput;
    disconnect?: Prisma.PlantingWhereInput | boolean;
    delete?: Prisma.PlantingWhereInput | boolean;
    connect?: Prisma.PlantingWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlantingUpdateToOneWithWhereWithoutRecommendationsInput, Prisma.PlantingUpdateWithoutRecommendationsInput>, Prisma.PlantingUncheckedUpdateWithoutRecommendationsInput>;
};
export type PlantingCreateNestedOneWithoutApplicationsInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutApplicationsInput, Prisma.PlantingUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutApplicationsInput;
    connect?: Prisma.PlantingWhereUniqueInput;
};
export type PlantingUpdateOneWithoutApplicationsNestedInput = {
    create?: Prisma.XOR<Prisma.PlantingCreateWithoutApplicationsInput, Prisma.PlantingUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.PlantingCreateOrConnectWithoutApplicationsInput;
    upsert?: Prisma.PlantingUpsertWithoutApplicationsInput;
    disconnect?: Prisma.PlantingWhereInput | boolean;
    delete?: Prisma.PlantingWhereInput | boolean;
    connect?: Prisma.PlantingWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlantingUpdateToOneWithWhereWithoutApplicationsInput, Prisma.PlantingUpdateWithoutApplicationsInput>, Prisma.PlantingUncheckedUpdateWithoutApplicationsInput>;
};
export type PlantingCreateWithoutParcelInput = {
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutPlantingInput;
};
export type PlantingUncheckedCreateWithoutParcelInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutPlantingInput;
};
export type PlantingCreateOrConnectWithoutParcelInput = {
    where: Prisma.PlantingWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutParcelInput, Prisma.PlantingUncheckedCreateWithoutParcelInput>;
};
export type PlantingCreateManyParcelInputEnvelope = {
    data: Prisma.PlantingCreateManyParcelInput | Prisma.PlantingCreateManyParcelInput[];
    skipDuplicates?: boolean;
};
export type PlantingUpsertWithWhereUniqueWithoutParcelInput = {
    where: Prisma.PlantingWhereUniqueInput;
    update: Prisma.XOR<Prisma.PlantingUpdateWithoutParcelInput, Prisma.PlantingUncheckedUpdateWithoutParcelInput>;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutParcelInput, Prisma.PlantingUncheckedCreateWithoutParcelInput>;
};
export type PlantingUpdateWithWhereUniqueWithoutParcelInput = {
    where: Prisma.PlantingWhereUniqueInput;
    data: Prisma.XOR<Prisma.PlantingUpdateWithoutParcelInput, Prisma.PlantingUncheckedUpdateWithoutParcelInput>;
};
export type PlantingUpdateManyWithWhereWithoutParcelInput = {
    where: Prisma.PlantingScalarWhereInput;
    data: Prisma.XOR<Prisma.PlantingUpdateManyMutationInput, Prisma.PlantingUncheckedUpdateManyWithoutParcelInput>;
};
export type PlantingScalarWhereInput = {
    AND?: Prisma.PlantingScalarWhereInput | Prisma.PlantingScalarWhereInput[];
    OR?: Prisma.PlantingScalarWhereInput[];
    NOT?: Prisma.PlantingScalarWhereInput | Prisma.PlantingScalarWhereInput[];
    id?: Prisma.IntFilter<"Planting"> | number;
    crop?: Prisma.StringFilter<"Planting"> | string;
    variety?: Prisma.StringNullableFilter<"Planting"> | string | null;
    plantingDate?: Prisma.DateTimeNullableFilter<"Planting"> | Date | string | null;
    phenologicalStage?: Prisma.StringNullableFilter<"Planting"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Planting"> | Date | string;
    parcelId?: Prisma.IntFilter<"Planting"> | number;
};
export type PlantingCreateWithoutEvidencesInput = {
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutPlantingsInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutPlantingInput;
};
export type PlantingUncheckedCreateWithoutEvidencesInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcelId: number;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutPlantingInput;
};
export type PlantingCreateOrConnectWithoutEvidencesInput = {
    where: Prisma.PlantingWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutEvidencesInput, Prisma.PlantingUncheckedCreateWithoutEvidencesInput>;
};
export type PlantingUpsertWithoutEvidencesInput = {
    update: Prisma.XOR<Prisma.PlantingUpdateWithoutEvidencesInput, Prisma.PlantingUncheckedUpdateWithoutEvidencesInput>;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutEvidencesInput, Prisma.PlantingUncheckedCreateWithoutEvidencesInput>;
    where?: Prisma.PlantingWhereInput;
};
export type PlantingUpdateToOneWithWhereWithoutEvidencesInput = {
    where?: Prisma.PlantingWhereInput;
    data: Prisma.XOR<Prisma.PlantingUpdateWithoutEvidencesInput, Prisma.PlantingUncheckedUpdateWithoutEvidencesInput>;
};
export type PlantingUpdateWithoutEvidencesInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutPlantingsNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateWithoutEvidencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutPlantingNestedInput;
};
export type PlantingCreateWithoutDiagnosesInput = {
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutPlantingsInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutPlantingInput;
};
export type PlantingUncheckedCreateWithoutDiagnosesInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcelId: number;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutPlantingInput;
};
export type PlantingCreateOrConnectWithoutDiagnosesInput = {
    where: Prisma.PlantingWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutDiagnosesInput, Prisma.PlantingUncheckedCreateWithoutDiagnosesInput>;
};
export type PlantingUpsertWithoutDiagnosesInput = {
    update: Prisma.XOR<Prisma.PlantingUpdateWithoutDiagnosesInput, Prisma.PlantingUncheckedUpdateWithoutDiagnosesInput>;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutDiagnosesInput, Prisma.PlantingUncheckedCreateWithoutDiagnosesInput>;
    where?: Prisma.PlantingWhereInput;
};
export type PlantingUpdateToOneWithWhereWithoutDiagnosesInput = {
    where?: Prisma.PlantingWhereInput;
    data: Prisma.XOR<Prisma.PlantingUpdateWithoutDiagnosesInput, Prisma.PlantingUncheckedUpdateWithoutDiagnosesInput>;
};
export type PlantingUpdateWithoutDiagnosesInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutPlantingsNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateWithoutDiagnosesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutPlantingNestedInput;
};
export type PlantingCreateWithoutRecommendationsInput = {
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutPlantingsInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutPlantingInput;
};
export type PlantingUncheckedCreateWithoutRecommendationsInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcelId: number;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutPlantingInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutPlantingInput;
};
export type PlantingCreateOrConnectWithoutRecommendationsInput = {
    where: Prisma.PlantingWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutRecommendationsInput, Prisma.PlantingUncheckedCreateWithoutRecommendationsInput>;
};
export type PlantingUpsertWithoutRecommendationsInput = {
    update: Prisma.XOR<Prisma.PlantingUpdateWithoutRecommendationsInput, Prisma.PlantingUncheckedUpdateWithoutRecommendationsInput>;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutRecommendationsInput, Prisma.PlantingUncheckedCreateWithoutRecommendationsInput>;
    where?: Prisma.PlantingWhereInput;
};
export type PlantingUpdateToOneWithWhereWithoutRecommendationsInput = {
    where?: Prisma.PlantingWhereInput;
    data: Prisma.XOR<Prisma.PlantingUpdateWithoutRecommendationsInput, Prisma.PlantingUncheckedUpdateWithoutRecommendationsInput>;
};
export type PlantingUpdateWithoutRecommendationsInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutPlantingsNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateWithoutRecommendationsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutPlantingNestedInput;
};
export type PlantingCreateWithoutApplicationsInput = {
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcel: Prisma.ParcelCreateNestedOneWithoutPlantingsInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutPlantingInput;
};
export type PlantingUncheckedCreateWithoutApplicationsInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
    parcelId: number;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutPlantingInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutPlantingInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutPlantingInput;
};
export type PlantingCreateOrConnectWithoutApplicationsInput = {
    where: Prisma.PlantingWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutApplicationsInput, Prisma.PlantingUncheckedCreateWithoutApplicationsInput>;
};
export type PlantingUpsertWithoutApplicationsInput = {
    update: Prisma.XOR<Prisma.PlantingUpdateWithoutApplicationsInput, Prisma.PlantingUncheckedUpdateWithoutApplicationsInput>;
    create: Prisma.XOR<Prisma.PlantingCreateWithoutApplicationsInput, Prisma.PlantingUncheckedCreateWithoutApplicationsInput>;
    where?: Prisma.PlantingWhereInput;
};
export type PlantingUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: Prisma.PlantingWhereInput;
    data: Prisma.XOR<Prisma.PlantingUpdateWithoutApplicationsInput, Prisma.PlantingUncheckedUpdateWithoutApplicationsInput>;
};
export type PlantingUpdateWithoutApplicationsInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcel?: Prisma.ParcelUpdateOneRequiredWithoutPlantingsNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateWithoutApplicationsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parcelId?: Prisma.IntFieldUpdateOperationsInput | number;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutPlantingNestedInput;
};
export type PlantingCreateManyParcelInput = {
    id?: number;
    crop: string;
    variety?: string | null;
    plantingDate?: Date | string | null;
    phenologicalStage?: string | null;
    createdAt?: Date | string;
};
export type PlantingUpdateWithoutParcelInput = {
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutPlantingNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutPlantingNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutPlantingNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutPlantingNestedInput;
};
export type PlantingUncheckedUpdateManyWithoutParcelInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    crop?: Prisma.StringFieldUpdateOperationsInput | string;
    variety?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plantingDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    phenologicalStage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlantingCountOutputType = {
    evidences: number;
    diagnoses: number;
    recommendations: number;
    applications: number;
};
export type PlantingCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    evidences?: boolean | PlantingCountOutputTypeCountEvidencesArgs;
    diagnoses?: boolean | PlantingCountOutputTypeCountDiagnosesArgs;
    recommendations?: boolean | PlantingCountOutputTypeCountRecommendationsArgs;
    applications?: boolean | PlantingCountOutputTypeCountApplicationsArgs;
};
export type PlantingCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingCountOutputTypeSelect<ExtArgs> | null;
};
export type PlantingCountOutputTypeCountEvidencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldEvidenceWhereInput;
};
export type PlantingCountOutputTypeCountDiagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosisWhereInput;
};
export type PlantingCountOutputTypeCountRecommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecommendationWhereInput;
};
export type PlantingCountOutputTypeCountApplicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApplicationWhereInput;
};
export type PlantingSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    crop?: boolean;
    variety?: boolean;
    plantingDate?: boolean;
    phenologicalStage?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    evidences?: boolean | Prisma.Planting$evidencesArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Planting$diagnosesArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Planting$recommendationsArgs<ExtArgs>;
    applications?: boolean | Prisma.Planting$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.PlantingCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["planting"]>;
export type PlantingSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    crop?: boolean;
    variety?: boolean;
    plantingDate?: boolean;
    phenologicalStage?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["planting"]>;
export type PlantingSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    crop?: boolean;
    variety?: boolean;
    plantingDate?: boolean;
    phenologicalStage?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["planting"]>;
export type PlantingSelectScalar = {
    id?: boolean;
    crop?: boolean;
    variety?: boolean;
    plantingDate?: boolean;
    phenologicalStage?: boolean;
    createdAt?: boolean;
    parcelId?: boolean;
};
export type PlantingOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "crop" | "variety" | "plantingDate" | "phenologicalStage" | "createdAt" | "parcelId", ExtArgs["result"]["planting"]>;
export type PlantingInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
    evidences?: boolean | Prisma.Planting$evidencesArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Planting$diagnosesArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Planting$recommendationsArgs<ExtArgs>;
    applications?: boolean | Prisma.Planting$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.PlantingCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PlantingIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
};
export type PlantingIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parcel?: boolean | Prisma.ParcelDefaultArgs<ExtArgs>;
};
export type $PlantingPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Planting";
    objects: {
        parcel: Prisma.$ParcelPayload<ExtArgs>;
        evidences: Prisma.$FieldEvidencePayload<ExtArgs>[];
        diagnoses: Prisma.$DiagnosisPayload<ExtArgs>[];
        recommendations: Prisma.$RecommendationPayload<ExtArgs>[];
        applications: Prisma.$ApplicationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        crop: string;
        variety: string | null;
        plantingDate: Date | null;
        phenologicalStage: string | null;
        createdAt: Date;
        parcelId: number;
    }, ExtArgs["result"]["planting"]>;
    composites: {};
};
export type PlantingGetPayload<S extends boolean | null | undefined | PlantingDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PlantingPayload, S>;
export type PlantingCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PlantingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PlantingCountAggregateInputType | true;
};
export interface PlantingDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Planting'];
        meta: {
            name: 'Planting';
        };
    };
    findUnique<T extends PlantingFindUniqueArgs>(args: Prisma.SelectSubset<T, PlantingFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PlantingFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PlantingFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PlantingFindFirstArgs>(args?: Prisma.SelectSubset<T, PlantingFindFirstArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PlantingFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PlantingFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PlantingFindManyArgs>(args?: Prisma.SelectSubset<T, PlantingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PlantingCreateArgs>(args: Prisma.SelectSubset<T, PlantingCreateArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PlantingCreateManyArgs>(args?: Prisma.SelectSubset<T, PlantingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PlantingCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PlantingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PlantingDeleteArgs>(args: Prisma.SelectSubset<T, PlantingDeleteArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PlantingUpdateArgs>(args: Prisma.SelectSubset<T, PlantingUpdateArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PlantingDeleteManyArgs>(args?: Prisma.SelectSubset<T, PlantingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PlantingUpdateManyArgs>(args: Prisma.SelectSubset<T, PlantingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PlantingUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PlantingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PlantingUpsertArgs>(args: Prisma.SelectSubset<T, PlantingUpsertArgs<ExtArgs>>): Prisma.Prisma__PlantingClient<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PlantingCountArgs>(args?: Prisma.Subset<T, PlantingCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PlantingCountAggregateOutputType> : number>;
    aggregate<T extends PlantingAggregateArgs>(args: Prisma.Subset<T, PlantingAggregateArgs>): Prisma.PrismaPromise<GetPlantingAggregateType<T>>;
    groupBy<T extends PlantingGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PlantingGroupByArgs['orderBy'];
    } : {
        orderBy?: PlantingGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PlantingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlantingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PlantingFieldRefs;
}
export interface Prisma__PlantingClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    parcel<T extends Prisma.ParcelDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ParcelDefaultArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    evidences<T extends Prisma.Planting$evidencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Planting$evidencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    diagnoses<T extends Prisma.Planting$diagnosesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Planting$diagnosesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    recommendations<T extends Prisma.Planting$recommendationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Planting$recommendationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecommendationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    applications<T extends Prisma.Planting$applicationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Planting$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PlantingFieldRefs {
    readonly id: Prisma.FieldRef<"Planting", 'Int'>;
    readonly crop: Prisma.FieldRef<"Planting", 'String'>;
    readonly variety: Prisma.FieldRef<"Planting", 'String'>;
    readonly plantingDate: Prisma.FieldRef<"Planting", 'DateTime'>;
    readonly phenologicalStage: Prisma.FieldRef<"Planting", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Planting", 'DateTime'>;
    readonly parcelId: Prisma.FieldRef<"Planting", 'Int'>;
}
export type PlantingFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where: Prisma.PlantingWhereUniqueInput;
};
export type PlantingFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where: Prisma.PlantingWhereUniqueInput;
};
export type PlantingFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where?: Prisma.PlantingWhereInput;
    orderBy?: Prisma.PlantingOrderByWithRelationInput | Prisma.PlantingOrderByWithRelationInput[];
    cursor?: Prisma.PlantingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlantingScalarFieldEnum | Prisma.PlantingScalarFieldEnum[];
};
export type PlantingFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where?: Prisma.PlantingWhereInput;
    orderBy?: Prisma.PlantingOrderByWithRelationInput | Prisma.PlantingOrderByWithRelationInput[];
    cursor?: Prisma.PlantingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlantingScalarFieldEnum | Prisma.PlantingScalarFieldEnum[];
};
export type PlantingFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where?: Prisma.PlantingWhereInput;
    orderBy?: Prisma.PlantingOrderByWithRelationInput | Prisma.PlantingOrderByWithRelationInput[];
    cursor?: Prisma.PlantingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlantingScalarFieldEnum | Prisma.PlantingScalarFieldEnum[];
};
export type PlantingCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PlantingCreateInput, Prisma.PlantingUncheckedCreateInput>;
};
export type PlantingCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PlantingCreateManyInput | Prisma.PlantingCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PlantingCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    data: Prisma.PlantingCreateManyInput | Prisma.PlantingCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PlantingIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PlantingUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PlantingUpdateInput, Prisma.PlantingUncheckedUpdateInput>;
    where: Prisma.PlantingWhereUniqueInput;
};
export type PlantingUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PlantingUpdateManyMutationInput, Prisma.PlantingUncheckedUpdateManyInput>;
    where?: Prisma.PlantingWhereInput;
    limit?: number;
};
export type PlantingUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PlantingUpdateManyMutationInput, Prisma.PlantingUncheckedUpdateManyInput>;
    where?: Prisma.PlantingWhereInput;
    limit?: number;
    include?: Prisma.PlantingIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PlantingUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where: Prisma.PlantingWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlantingCreateInput, Prisma.PlantingUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PlantingUpdateInput, Prisma.PlantingUncheckedUpdateInput>;
};
export type PlantingDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
    where: Prisma.PlantingWhereUniqueInput;
};
export type PlantingDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlantingWhereInput;
    limit?: number;
};
export type Planting$evidencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Planting$diagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Planting$recommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Planting$applicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ApplicationSelect<ExtArgs> | null;
    omit?: Prisma.ApplicationOmit<ExtArgs> | null;
    include?: Prisma.ApplicationInclude<ExtArgs> | null;
    where?: Prisma.ApplicationWhereInput;
    orderBy?: Prisma.ApplicationOrderByWithRelationInput | Prisma.ApplicationOrderByWithRelationInput[];
    cursor?: Prisma.ApplicationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ApplicationScalarFieldEnum | Prisma.ApplicationScalarFieldEnum[];
};
export type PlantingDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlantingSelect<ExtArgs> | null;
    omit?: Prisma.PlantingOmit<ExtArgs> | null;
    include?: Prisma.PlantingInclude<ExtArgs> | null;
};
