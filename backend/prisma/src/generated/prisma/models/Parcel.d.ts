import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ParcelModel = runtime.Types.Result.DefaultSelection<Prisma.$ParcelPayload>;
export type AggregateParcel = {
    _count: ParcelCountAggregateOutputType | null;
    _avg: ParcelAvgAggregateOutputType | null;
    _sum: ParcelSumAggregateOutputType | null;
    _min: ParcelMinAggregateOutputType | null;
    _max: ParcelMaxAggregateOutputType | null;
};
export type ParcelAvgAggregateOutputType = {
    id: number | null;
    area: number | null;
    producerId: number | null;
};
export type ParcelSumAggregateOutputType = {
    id: number | null;
    area: number | null;
    producerId: number | null;
};
export type ParcelMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    area: number | null;
    irrigationType: string | null;
    soilType: string | null;
    location: string | null;
    createdAt: Date | null;
    producerId: number | null;
};
export type ParcelMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    area: number | null;
    irrigationType: string | null;
    soilType: string | null;
    location: string | null;
    createdAt: Date | null;
    producerId: number | null;
};
export type ParcelCountAggregateOutputType = {
    id: number;
    name: number;
    area: number;
    irrigationType: number;
    soilType: number;
    location: number;
    createdAt: number;
    producerId: number;
    _all: number;
};
export type ParcelAvgAggregateInputType = {
    id?: true;
    area?: true;
    producerId?: true;
};
export type ParcelSumAggregateInputType = {
    id?: true;
    area?: true;
    producerId?: true;
};
export type ParcelMinAggregateInputType = {
    id?: true;
    name?: true;
    area?: true;
    irrigationType?: true;
    soilType?: true;
    location?: true;
    createdAt?: true;
    producerId?: true;
};
export type ParcelMaxAggregateInputType = {
    id?: true;
    name?: true;
    area?: true;
    irrigationType?: true;
    soilType?: true;
    location?: true;
    createdAt?: true;
    producerId?: true;
};
export type ParcelCountAggregateInputType = {
    id?: true;
    name?: true;
    area?: true;
    irrigationType?: true;
    soilType?: true;
    location?: true;
    createdAt?: true;
    producerId?: true;
    _all?: true;
};
export type ParcelAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParcelWhereInput;
    orderBy?: Prisma.ParcelOrderByWithRelationInput | Prisma.ParcelOrderByWithRelationInput[];
    cursor?: Prisma.ParcelWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ParcelCountAggregateInputType;
    _avg?: ParcelAvgAggregateInputType;
    _sum?: ParcelSumAggregateInputType;
    _min?: ParcelMinAggregateInputType;
    _max?: ParcelMaxAggregateInputType;
};
export type GetParcelAggregateType<T extends ParcelAggregateArgs> = {
    [P in keyof T & keyof AggregateParcel]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateParcel[P]> : Prisma.GetScalarType<T[P], AggregateParcel[P]>;
};
export type ParcelGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParcelWhereInput;
    orderBy?: Prisma.ParcelOrderByWithAggregationInput | Prisma.ParcelOrderByWithAggregationInput[];
    by: Prisma.ParcelScalarFieldEnum[] | Prisma.ParcelScalarFieldEnum;
    having?: Prisma.ParcelScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ParcelCountAggregateInputType | true;
    _avg?: ParcelAvgAggregateInputType;
    _sum?: ParcelSumAggregateInputType;
    _min?: ParcelMinAggregateInputType;
    _max?: ParcelMaxAggregateInputType;
};
export type ParcelGroupByOutputType = {
    id: number;
    name: string;
    area: number | null;
    irrigationType: string | null;
    soilType: string | null;
    location: string | null;
    createdAt: Date;
    producerId: number;
    _count: ParcelCountAggregateOutputType | null;
    _avg: ParcelAvgAggregateOutputType | null;
    _sum: ParcelSumAggregateOutputType | null;
    _min: ParcelMinAggregateOutputType | null;
    _max: ParcelMaxAggregateOutputType | null;
};
export type GetParcelGroupByPayload<T extends ParcelGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ParcelGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ParcelGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ParcelGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ParcelGroupByOutputType[P]>;
}>>;
export type ParcelWhereInput = {
    AND?: Prisma.ParcelWhereInput | Prisma.ParcelWhereInput[];
    OR?: Prisma.ParcelWhereInput[];
    NOT?: Prisma.ParcelWhereInput | Prisma.ParcelWhereInput[];
    id?: Prisma.IntFilter<"Parcel"> | number;
    name?: Prisma.StringFilter<"Parcel"> | string;
    area?: Prisma.FloatNullableFilter<"Parcel"> | number | null;
    irrigationType?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    soilType?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    location?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Parcel"> | Date | string;
    producerId?: Prisma.IntFilter<"Parcel"> | number;
    producer?: Prisma.XOR<Prisma.ProducerScalarRelationFilter, Prisma.ProducerWhereInput>;
    plantings?: Prisma.PlantingListRelationFilter;
    evidences?: Prisma.FieldEvidenceListRelationFilter;
    diagnoses?: Prisma.DiagnosisListRelationFilter;
    recommendations?: Prisma.RecommendationListRelationFilter;
    applications?: Prisma.ApplicationListRelationFilter;
    alerts?: Prisma.AlertListRelationFilter;
};
export type ParcelOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    area?: Prisma.SortOrderInput | Prisma.SortOrder;
    irrigationType?: Prisma.SortOrderInput | Prisma.SortOrder;
    soilType?: Prisma.SortOrderInput | Prisma.SortOrder;
    location?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
    producer?: Prisma.ProducerOrderByWithRelationInput;
    plantings?: Prisma.PlantingOrderByRelationAggregateInput;
    evidences?: Prisma.FieldEvidenceOrderByRelationAggregateInput;
    diagnoses?: Prisma.DiagnosisOrderByRelationAggregateInput;
    recommendations?: Prisma.RecommendationOrderByRelationAggregateInput;
    applications?: Prisma.ApplicationOrderByRelationAggregateInput;
    alerts?: Prisma.AlertOrderByRelationAggregateInput;
};
export type ParcelWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.ParcelWhereInput | Prisma.ParcelWhereInput[];
    OR?: Prisma.ParcelWhereInput[];
    NOT?: Prisma.ParcelWhereInput | Prisma.ParcelWhereInput[];
    name?: Prisma.StringFilter<"Parcel"> | string;
    area?: Prisma.FloatNullableFilter<"Parcel"> | number | null;
    irrigationType?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    soilType?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    location?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Parcel"> | Date | string;
    producerId?: Prisma.IntFilter<"Parcel"> | number;
    producer?: Prisma.XOR<Prisma.ProducerScalarRelationFilter, Prisma.ProducerWhereInput>;
    plantings?: Prisma.PlantingListRelationFilter;
    evidences?: Prisma.FieldEvidenceListRelationFilter;
    diagnoses?: Prisma.DiagnosisListRelationFilter;
    recommendations?: Prisma.RecommendationListRelationFilter;
    applications?: Prisma.ApplicationListRelationFilter;
    alerts?: Prisma.AlertListRelationFilter;
}, "id">;
export type ParcelOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    area?: Prisma.SortOrderInput | Prisma.SortOrder;
    irrigationType?: Prisma.SortOrderInput | Prisma.SortOrder;
    soilType?: Prisma.SortOrderInput | Prisma.SortOrder;
    location?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
    _count?: Prisma.ParcelCountOrderByAggregateInput;
    _avg?: Prisma.ParcelAvgOrderByAggregateInput;
    _max?: Prisma.ParcelMaxOrderByAggregateInput;
    _min?: Prisma.ParcelMinOrderByAggregateInput;
    _sum?: Prisma.ParcelSumOrderByAggregateInput;
};
export type ParcelScalarWhereWithAggregatesInput = {
    AND?: Prisma.ParcelScalarWhereWithAggregatesInput | Prisma.ParcelScalarWhereWithAggregatesInput[];
    OR?: Prisma.ParcelScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ParcelScalarWhereWithAggregatesInput | Prisma.ParcelScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Parcel"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Parcel"> | string;
    area?: Prisma.FloatNullableWithAggregatesFilter<"Parcel"> | number | null;
    irrigationType?: Prisma.StringNullableWithAggregatesFilter<"Parcel"> | string | null;
    soilType?: Prisma.StringNullableWithAggregatesFilter<"Parcel"> | string | null;
    location?: Prisma.StringNullableWithAggregatesFilter<"Parcel"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Parcel"> | Date | string;
    producerId?: Prisma.IntWithAggregatesFilter<"Parcel"> | number;
};
export type ParcelCreateInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateManyInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
};
export type ParcelUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParcelUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ParcelListRelationFilter = {
    every?: Prisma.ParcelWhereInput;
    some?: Prisma.ParcelWhereInput;
    none?: Prisma.ParcelWhereInput;
};
export type ParcelOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ParcelCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    irrigationType?: Prisma.SortOrder;
    soilType?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
};
export type ParcelAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
};
export type ParcelMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    irrigationType?: Prisma.SortOrder;
    soilType?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
};
export type ParcelMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    irrigationType?: Prisma.SortOrder;
    soilType?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
};
export type ParcelSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    producerId?: Prisma.SortOrder;
};
export type ParcelScalarRelationFilter = {
    is?: Prisma.ParcelWhereInput;
    isNot?: Prisma.ParcelWhereInput;
};
export type ParcelCreateNestedManyWithoutProducerInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutProducerInput, Prisma.ParcelUncheckedCreateWithoutProducerInput> | Prisma.ParcelCreateWithoutProducerInput[] | Prisma.ParcelUncheckedCreateWithoutProducerInput[];
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutProducerInput | Prisma.ParcelCreateOrConnectWithoutProducerInput[];
    createMany?: Prisma.ParcelCreateManyProducerInputEnvelope;
    connect?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
};
export type ParcelUncheckedCreateNestedManyWithoutProducerInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutProducerInput, Prisma.ParcelUncheckedCreateWithoutProducerInput> | Prisma.ParcelCreateWithoutProducerInput[] | Prisma.ParcelUncheckedCreateWithoutProducerInput[];
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutProducerInput | Prisma.ParcelCreateOrConnectWithoutProducerInput[];
    createMany?: Prisma.ParcelCreateManyProducerInputEnvelope;
    connect?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
};
export type ParcelUpdateManyWithoutProducerNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutProducerInput, Prisma.ParcelUncheckedCreateWithoutProducerInput> | Prisma.ParcelCreateWithoutProducerInput[] | Prisma.ParcelUncheckedCreateWithoutProducerInput[];
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutProducerInput | Prisma.ParcelCreateOrConnectWithoutProducerInput[];
    upsert?: Prisma.ParcelUpsertWithWhereUniqueWithoutProducerInput | Prisma.ParcelUpsertWithWhereUniqueWithoutProducerInput[];
    createMany?: Prisma.ParcelCreateManyProducerInputEnvelope;
    set?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    disconnect?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    delete?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    connect?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    update?: Prisma.ParcelUpdateWithWhereUniqueWithoutProducerInput | Prisma.ParcelUpdateWithWhereUniqueWithoutProducerInput[];
    updateMany?: Prisma.ParcelUpdateManyWithWhereWithoutProducerInput | Prisma.ParcelUpdateManyWithWhereWithoutProducerInput[];
    deleteMany?: Prisma.ParcelScalarWhereInput | Prisma.ParcelScalarWhereInput[];
};
export type ParcelUncheckedUpdateManyWithoutProducerNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutProducerInput, Prisma.ParcelUncheckedCreateWithoutProducerInput> | Prisma.ParcelCreateWithoutProducerInput[] | Prisma.ParcelUncheckedCreateWithoutProducerInput[];
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutProducerInput | Prisma.ParcelCreateOrConnectWithoutProducerInput[];
    upsert?: Prisma.ParcelUpsertWithWhereUniqueWithoutProducerInput | Prisma.ParcelUpsertWithWhereUniqueWithoutProducerInput[];
    createMany?: Prisma.ParcelCreateManyProducerInputEnvelope;
    set?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    disconnect?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    delete?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    connect?: Prisma.ParcelWhereUniqueInput | Prisma.ParcelWhereUniqueInput[];
    update?: Prisma.ParcelUpdateWithWhereUniqueWithoutProducerInput | Prisma.ParcelUpdateWithWhereUniqueWithoutProducerInput[];
    updateMany?: Prisma.ParcelUpdateManyWithWhereWithoutProducerInput | Prisma.ParcelUpdateManyWithWhereWithoutProducerInput[];
    deleteMany?: Prisma.ParcelScalarWhereInput | Prisma.ParcelScalarWhereInput[];
};
export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type ParcelCreateNestedOneWithoutPlantingsInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutPlantingsInput, Prisma.ParcelUncheckedCreateWithoutPlantingsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutPlantingsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateOneRequiredWithoutPlantingsNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutPlantingsInput, Prisma.ParcelUncheckedCreateWithoutPlantingsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutPlantingsInput;
    upsert?: Prisma.ParcelUpsertWithoutPlantingsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ParcelUpdateToOneWithWhereWithoutPlantingsInput, Prisma.ParcelUpdateWithoutPlantingsInput>, Prisma.ParcelUncheckedUpdateWithoutPlantingsInput>;
};
export type ParcelCreateNestedOneWithoutEvidencesInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutEvidencesInput, Prisma.ParcelUncheckedCreateWithoutEvidencesInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutEvidencesInput;
    connect?: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateOneRequiredWithoutEvidencesNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutEvidencesInput, Prisma.ParcelUncheckedCreateWithoutEvidencesInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutEvidencesInput;
    upsert?: Prisma.ParcelUpsertWithoutEvidencesInput;
    connect?: Prisma.ParcelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ParcelUpdateToOneWithWhereWithoutEvidencesInput, Prisma.ParcelUpdateWithoutEvidencesInput>, Prisma.ParcelUncheckedUpdateWithoutEvidencesInput>;
};
export type ParcelCreateNestedOneWithoutDiagnosesInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutDiagnosesInput, Prisma.ParcelUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutDiagnosesInput;
    connect?: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateOneRequiredWithoutDiagnosesNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutDiagnosesInput, Prisma.ParcelUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutDiagnosesInput;
    upsert?: Prisma.ParcelUpsertWithoutDiagnosesInput;
    connect?: Prisma.ParcelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ParcelUpdateToOneWithWhereWithoutDiagnosesInput, Prisma.ParcelUpdateWithoutDiagnosesInput>, Prisma.ParcelUncheckedUpdateWithoutDiagnosesInput>;
};
export type ParcelCreateNestedOneWithoutRecommendationsInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutRecommendationsInput, Prisma.ParcelUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutRecommendationsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateOneRequiredWithoutRecommendationsNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutRecommendationsInput, Prisma.ParcelUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutRecommendationsInput;
    upsert?: Prisma.ParcelUpsertWithoutRecommendationsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ParcelUpdateToOneWithWhereWithoutRecommendationsInput, Prisma.ParcelUpdateWithoutRecommendationsInput>, Prisma.ParcelUncheckedUpdateWithoutRecommendationsInput>;
};
export type ParcelCreateNestedOneWithoutApplicationsInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutApplicationsInput, Prisma.ParcelUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutApplicationsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateOneRequiredWithoutApplicationsNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutApplicationsInput, Prisma.ParcelUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutApplicationsInput;
    upsert?: Prisma.ParcelUpsertWithoutApplicationsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ParcelUpdateToOneWithWhereWithoutApplicationsInput, Prisma.ParcelUpdateWithoutApplicationsInput>, Prisma.ParcelUncheckedUpdateWithoutApplicationsInput>;
};
export type ParcelCreateNestedOneWithoutAlertsInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutAlertsInput, Prisma.ParcelUncheckedCreateWithoutAlertsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutAlertsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateOneRequiredWithoutAlertsNestedInput = {
    create?: Prisma.XOR<Prisma.ParcelCreateWithoutAlertsInput, Prisma.ParcelUncheckedCreateWithoutAlertsInput>;
    connectOrCreate?: Prisma.ParcelCreateOrConnectWithoutAlertsInput;
    upsert?: Prisma.ParcelUpsertWithoutAlertsInput;
    connect?: Prisma.ParcelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ParcelUpdateToOneWithWhereWithoutAlertsInput, Prisma.ParcelUpdateWithoutAlertsInput>, Prisma.ParcelUncheckedUpdateWithoutAlertsInput>;
};
export type ParcelCreateWithoutProducerInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutProducerInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutProducerInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutProducerInput, Prisma.ParcelUncheckedCreateWithoutProducerInput>;
};
export type ParcelCreateManyProducerInputEnvelope = {
    data: Prisma.ParcelCreateManyProducerInput | Prisma.ParcelCreateManyProducerInput[];
    skipDuplicates?: boolean;
};
export type ParcelUpsertWithWhereUniqueWithoutProducerInput = {
    where: Prisma.ParcelWhereUniqueInput;
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutProducerInput, Prisma.ParcelUncheckedUpdateWithoutProducerInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutProducerInput, Prisma.ParcelUncheckedCreateWithoutProducerInput>;
};
export type ParcelUpdateWithWhereUniqueWithoutProducerInput = {
    where: Prisma.ParcelWhereUniqueInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutProducerInput, Prisma.ParcelUncheckedUpdateWithoutProducerInput>;
};
export type ParcelUpdateManyWithWhereWithoutProducerInput = {
    where: Prisma.ParcelScalarWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateManyMutationInput, Prisma.ParcelUncheckedUpdateManyWithoutProducerInput>;
};
export type ParcelScalarWhereInput = {
    AND?: Prisma.ParcelScalarWhereInput | Prisma.ParcelScalarWhereInput[];
    OR?: Prisma.ParcelScalarWhereInput[];
    NOT?: Prisma.ParcelScalarWhereInput | Prisma.ParcelScalarWhereInput[];
    id?: Prisma.IntFilter<"Parcel"> | number;
    name?: Prisma.StringFilter<"Parcel"> | string;
    area?: Prisma.FloatNullableFilter<"Parcel"> | number | null;
    irrigationType?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    soilType?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    location?: Prisma.StringNullableFilter<"Parcel"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Parcel"> | Date | string;
    producerId?: Prisma.IntFilter<"Parcel"> | number;
};
export type ParcelCreateWithoutPlantingsInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutPlantingsInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutPlantingsInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutPlantingsInput, Prisma.ParcelUncheckedCreateWithoutPlantingsInput>;
};
export type ParcelUpsertWithoutPlantingsInput = {
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutPlantingsInput, Prisma.ParcelUncheckedUpdateWithoutPlantingsInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutPlantingsInput, Prisma.ParcelUncheckedCreateWithoutPlantingsInput>;
    where?: Prisma.ParcelWhereInput;
};
export type ParcelUpdateToOneWithWhereWithoutPlantingsInput = {
    where?: Prisma.ParcelWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutPlantingsInput, Prisma.ParcelUncheckedUpdateWithoutPlantingsInput>;
};
export type ParcelUpdateWithoutPlantingsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutPlantingsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateWithoutEvidencesInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutEvidencesInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutEvidencesInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutEvidencesInput, Prisma.ParcelUncheckedCreateWithoutEvidencesInput>;
};
export type ParcelUpsertWithoutEvidencesInput = {
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutEvidencesInput, Prisma.ParcelUncheckedUpdateWithoutEvidencesInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutEvidencesInput, Prisma.ParcelUncheckedCreateWithoutEvidencesInput>;
    where?: Prisma.ParcelWhereInput;
};
export type ParcelUpdateToOneWithWhereWithoutEvidencesInput = {
    where?: Prisma.ParcelWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutEvidencesInput, Prisma.ParcelUncheckedUpdateWithoutEvidencesInput>;
};
export type ParcelUpdateWithoutEvidencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutEvidencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateWithoutDiagnosesInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutDiagnosesInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutDiagnosesInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutDiagnosesInput, Prisma.ParcelUncheckedCreateWithoutDiagnosesInput>;
};
export type ParcelUpsertWithoutDiagnosesInput = {
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutDiagnosesInput, Prisma.ParcelUncheckedUpdateWithoutDiagnosesInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutDiagnosesInput, Prisma.ParcelUncheckedCreateWithoutDiagnosesInput>;
    where?: Prisma.ParcelWhereInput;
};
export type ParcelUpdateToOneWithWhereWithoutDiagnosesInput = {
    where?: Prisma.ParcelWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutDiagnosesInput, Prisma.ParcelUncheckedUpdateWithoutDiagnosesInput>;
};
export type ParcelUpdateWithoutDiagnosesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutDiagnosesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateWithoutRecommendationsInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutRecommendationsInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutRecommendationsInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutRecommendationsInput, Prisma.ParcelUncheckedCreateWithoutRecommendationsInput>;
};
export type ParcelUpsertWithoutRecommendationsInput = {
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutRecommendationsInput, Prisma.ParcelUncheckedUpdateWithoutRecommendationsInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutRecommendationsInput, Prisma.ParcelUncheckedCreateWithoutRecommendationsInput>;
    where?: Prisma.ParcelWhereInput;
};
export type ParcelUpdateToOneWithWhereWithoutRecommendationsInput = {
    where?: Prisma.ParcelWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutRecommendationsInput, Prisma.ParcelUncheckedUpdateWithoutRecommendationsInput>;
};
export type ParcelUpdateWithoutRecommendationsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutRecommendationsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateWithoutApplicationsInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutApplicationsInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    alerts?: Prisma.AlertUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutApplicationsInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutApplicationsInput, Prisma.ParcelUncheckedCreateWithoutApplicationsInput>;
};
export type ParcelUpsertWithoutApplicationsInput = {
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutApplicationsInput, Prisma.ParcelUncheckedUpdateWithoutApplicationsInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutApplicationsInput, Prisma.ParcelUncheckedCreateWithoutApplicationsInput>;
    where?: Prisma.ParcelWhereInput;
};
export type ParcelUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: Prisma.ParcelWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutApplicationsInput, Prisma.ParcelUncheckedUpdateWithoutApplicationsInput>;
};
export type ParcelUpdateWithoutApplicationsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutApplicationsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateWithoutAlertsInput = {
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producer: Prisma.ProducerCreateNestedOneWithoutParcelsInput;
    plantings?: Prisma.PlantingCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutParcelInput;
};
export type ParcelUncheckedCreateWithoutAlertsInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
    producerId: number;
    plantings?: Prisma.PlantingUncheckedCreateNestedManyWithoutParcelInput;
    evidences?: Prisma.FieldEvidenceUncheckedCreateNestedManyWithoutParcelInput;
    diagnoses?: Prisma.DiagnosisUncheckedCreateNestedManyWithoutParcelInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutParcelInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutParcelInput;
};
export type ParcelCreateOrConnectWithoutAlertsInput = {
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutAlertsInput, Prisma.ParcelUncheckedCreateWithoutAlertsInput>;
};
export type ParcelUpsertWithoutAlertsInput = {
    update: Prisma.XOR<Prisma.ParcelUpdateWithoutAlertsInput, Prisma.ParcelUncheckedUpdateWithoutAlertsInput>;
    create: Prisma.XOR<Prisma.ParcelCreateWithoutAlertsInput, Prisma.ParcelUncheckedCreateWithoutAlertsInput>;
    where?: Prisma.ParcelWhereInput;
};
export type ParcelUpdateToOneWithWhereWithoutAlertsInput = {
    where?: Prisma.ParcelWhereInput;
    data: Prisma.XOR<Prisma.ParcelUpdateWithoutAlertsInput, Prisma.ParcelUncheckedUpdateWithoutAlertsInput>;
};
export type ParcelUpdateWithoutAlertsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producer?: Prisma.ProducerUpdateOneRequiredWithoutParcelsNestedInput;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutAlertsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    producerId?: Prisma.IntFieldUpdateOperationsInput | number;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelCreateManyProducerInput = {
    id?: number;
    name: string;
    area?: number | null;
    irrigationType?: string | null;
    soilType?: string | null;
    location?: string | null;
    createdAt?: Date | string;
};
export type ParcelUpdateWithoutProducerInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plantings?: Prisma.PlantingUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateWithoutProducerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plantings?: Prisma.PlantingUncheckedUpdateManyWithoutParcelNestedInput;
    evidences?: Prisma.FieldEvidenceUncheckedUpdateManyWithoutParcelNestedInput;
    diagnoses?: Prisma.DiagnosisUncheckedUpdateManyWithoutParcelNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutParcelNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutParcelNestedInput;
    alerts?: Prisma.AlertUncheckedUpdateManyWithoutParcelNestedInput;
};
export type ParcelUncheckedUpdateManyWithoutProducerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    area?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    irrigationType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    soilType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParcelCountOutputType = {
    plantings: number;
    evidences: number;
    diagnoses: number;
    recommendations: number;
    applications: number;
    alerts: number;
};
export type ParcelCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    plantings?: boolean | ParcelCountOutputTypeCountPlantingsArgs;
    evidences?: boolean | ParcelCountOutputTypeCountEvidencesArgs;
    diagnoses?: boolean | ParcelCountOutputTypeCountDiagnosesArgs;
    recommendations?: boolean | ParcelCountOutputTypeCountRecommendationsArgs;
    applications?: boolean | ParcelCountOutputTypeCountApplicationsArgs;
    alerts?: boolean | ParcelCountOutputTypeCountAlertsArgs;
};
export type ParcelCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelCountOutputTypeSelect<ExtArgs> | null;
};
export type ParcelCountOutputTypeCountPlantingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlantingWhereInput;
};
export type ParcelCountOutputTypeCountEvidencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldEvidenceWhereInput;
};
export type ParcelCountOutputTypeCountDiagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosisWhereInput;
};
export type ParcelCountOutputTypeCountRecommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecommendationWhereInput;
};
export type ParcelCountOutputTypeCountApplicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApplicationWhereInput;
};
export type ParcelCountOutputTypeCountAlertsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AlertWhereInput;
};
export type ParcelSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    area?: boolean;
    irrigationType?: boolean;
    soilType?: boolean;
    location?: boolean;
    createdAt?: boolean;
    producerId?: boolean;
    producer?: boolean | Prisma.ProducerDefaultArgs<ExtArgs>;
    plantings?: boolean | Prisma.Parcel$plantingsArgs<ExtArgs>;
    evidences?: boolean | Prisma.Parcel$evidencesArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Parcel$diagnosesArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Parcel$recommendationsArgs<ExtArgs>;
    applications?: boolean | Prisma.Parcel$applicationsArgs<ExtArgs>;
    alerts?: boolean | Prisma.Parcel$alertsArgs<ExtArgs>;
    _count?: boolean | Prisma.ParcelCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["parcel"]>;
export type ParcelSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    area?: boolean;
    irrigationType?: boolean;
    soilType?: boolean;
    location?: boolean;
    createdAt?: boolean;
    producerId?: boolean;
    producer?: boolean | Prisma.ProducerDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["parcel"]>;
export type ParcelSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    area?: boolean;
    irrigationType?: boolean;
    soilType?: boolean;
    location?: boolean;
    createdAt?: boolean;
    producerId?: boolean;
    producer?: boolean | Prisma.ProducerDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["parcel"]>;
export type ParcelSelectScalar = {
    id?: boolean;
    name?: boolean;
    area?: boolean;
    irrigationType?: boolean;
    soilType?: boolean;
    location?: boolean;
    createdAt?: boolean;
    producerId?: boolean;
};
export type ParcelOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "area" | "irrigationType" | "soilType" | "location" | "createdAt" | "producerId", ExtArgs["result"]["parcel"]>;
export type ParcelInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    producer?: boolean | Prisma.ProducerDefaultArgs<ExtArgs>;
    plantings?: boolean | Prisma.Parcel$plantingsArgs<ExtArgs>;
    evidences?: boolean | Prisma.Parcel$evidencesArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Parcel$diagnosesArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Parcel$recommendationsArgs<ExtArgs>;
    applications?: boolean | Prisma.Parcel$applicationsArgs<ExtArgs>;
    alerts?: boolean | Prisma.Parcel$alertsArgs<ExtArgs>;
    _count?: boolean | Prisma.ParcelCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ParcelIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    producer?: boolean | Prisma.ProducerDefaultArgs<ExtArgs>;
};
export type ParcelIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    producer?: boolean | Prisma.ProducerDefaultArgs<ExtArgs>;
};
export type $ParcelPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Parcel";
    objects: {
        producer: Prisma.$ProducerPayload<ExtArgs>;
        plantings: Prisma.$PlantingPayload<ExtArgs>[];
        evidences: Prisma.$FieldEvidencePayload<ExtArgs>[];
        diagnoses: Prisma.$DiagnosisPayload<ExtArgs>[];
        recommendations: Prisma.$RecommendationPayload<ExtArgs>[];
        applications: Prisma.$ApplicationPayload<ExtArgs>[];
        alerts: Prisma.$AlertPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        area: number | null;
        irrigationType: string | null;
        soilType: string | null;
        location: string | null;
        createdAt: Date;
        producerId: number;
    }, ExtArgs["result"]["parcel"]>;
    composites: {};
};
export type ParcelGetPayload<S extends boolean | null | undefined | ParcelDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ParcelPayload, S>;
export type ParcelCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ParcelFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ParcelCountAggregateInputType | true;
};
export interface ParcelDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Parcel'];
        meta: {
            name: 'Parcel';
        };
    };
    findUnique<T extends ParcelFindUniqueArgs>(args: Prisma.SelectSubset<T, ParcelFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ParcelFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ParcelFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ParcelFindFirstArgs>(args?: Prisma.SelectSubset<T, ParcelFindFirstArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ParcelFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ParcelFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ParcelFindManyArgs>(args?: Prisma.SelectSubset<T, ParcelFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ParcelCreateArgs>(args: Prisma.SelectSubset<T, ParcelCreateArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ParcelCreateManyArgs>(args?: Prisma.SelectSubset<T, ParcelCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ParcelCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ParcelCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ParcelDeleteArgs>(args: Prisma.SelectSubset<T, ParcelDeleteArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ParcelUpdateArgs>(args: Prisma.SelectSubset<T, ParcelUpdateArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ParcelDeleteManyArgs>(args?: Prisma.SelectSubset<T, ParcelDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ParcelUpdateManyArgs>(args: Prisma.SelectSubset<T, ParcelUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ParcelUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ParcelUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ParcelUpsertArgs>(args: Prisma.SelectSubset<T, ParcelUpsertArgs<ExtArgs>>): Prisma.Prisma__ParcelClient<runtime.Types.Result.GetResult<Prisma.$ParcelPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ParcelCountArgs>(args?: Prisma.Subset<T, ParcelCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ParcelCountAggregateOutputType> : number>;
    aggregate<T extends ParcelAggregateArgs>(args: Prisma.Subset<T, ParcelAggregateArgs>): Prisma.PrismaPromise<GetParcelAggregateType<T>>;
    groupBy<T extends ParcelGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ParcelGroupByArgs['orderBy'];
    } : {
        orderBy?: ParcelGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ParcelGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetParcelGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ParcelFieldRefs;
}
export interface Prisma__ParcelClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    producer<T extends Prisma.ProducerDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProducerDefaultArgs<ExtArgs>>): Prisma.Prisma__ProducerClient<runtime.Types.Result.GetResult<Prisma.$ProducerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    plantings<T extends Prisma.Parcel$plantingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Parcel$plantingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlantingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    evidences<T extends Prisma.Parcel$evidencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Parcel$evidencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldEvidencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    diagnoses<T extends Prisma.Parcel$diagnosesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Parcel$diagnosesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    recommendations<T extends Prisma.Parcel$recommendationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Parcel$recommendationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecommendationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    applications<T extends Prisma.Parcel$applicationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Parcel$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    alerts<T extends Prisma.Parcel$alertsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Parcel$alertsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ParcelFieldRefs {
    readonly id: Prisma.FieldRef<"Parcel", 'Int'>;
    readonly name: Prisma.FieldRef<"Parcel", 'String'>;
    readonly area: Prisma.FieldRef<"Parcel", 'Float'>;
    readonly irrigationType: Prisma.FieldRef<"Parcel", 'String'>;
    readonly soilType: Prisma.FieldRef<"Parcel", 'String'>;
    readonly location: Prisma.FieldRef<"Parcel", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Parcel", 'DateTime'>;
    readonly producerId: Prisma.FieldRef<"Parcel", 'Int'>;
}
export type ParcelFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    where: Prisma.ParcelWhereUniqueInput;
};
export type ParcelFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    where: Prisma.ParcelWhereUniqueInput;
};
export type ParcelFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParcelFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParcelFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParcelCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParcelCreateInput, Prisma.ParcelUncheckedCreateInput>;
};
export type ParcelCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ParcelCreateManyInput | Prisma.ParcelCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ParcelCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    data: Prisma.ParcelCreateManyInput | Prisma.ParcelCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ParcelIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ParcelUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParcelUpdateInput, Prisma.ParcelUncheckedUpdateInput>;
    where: Prisma.ParcelWhereUniqueInput;
};
export type ParcelUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ParcelUpdateManyMutationInput, Prisma.ParcelUncheckedUpdateManyInput>;
    where?: Prisma.ParcelWhereInput;
    limit?: number;
};
export type ParcelUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParcelUpdateManyMutationInput, Prisma.ParcelUncheckedUpdateManyInput>;
    where?: Prisma.ParcelWhereInput;
    limit?: number;
    include?: Prisma.ParcelIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ParcelUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    where: Prisma.ParcelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParcelCreateInput, Prisma.ParcelUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ParcelUpdateInput, Prisma.ParcelUncheckedUpdateInput>;
};
export type ParcelDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
    where: Prisma.ParcelWhereUniqueInput;
};
export type ParcelDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParcelWhereInput;
    limit?: number;
};
export type Parcel$plantingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Parcel$evidencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Parcel$diagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Parcel$recommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Parcel$applicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Parcel$alertsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParcelDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParcelSelect<ExtArgs> | null;
    omit?: Prisma.ParcelOmit<ExtArgs> | null;
    include?: Prisma.ParcelInclude<ExtArgs> | null;
};
