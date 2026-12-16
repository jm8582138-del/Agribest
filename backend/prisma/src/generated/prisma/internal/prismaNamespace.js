"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.NullsOrder = exports.QueryMode = exports.SortOrder = exports.AlertScalarFieldEnum = exports.ApplicationScalarFieldEnum = exports.RecommendationScalarFieldEnum = exports.DiagnosisScalarFieldEnum = exports.FieldEvidenceScalarFieldEnum = exports.PlantingScalarFieldEnum = exports.ParcelScalarFieldEnum = exports.ProducerScalarFieldEnum = exports.UserScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.0",
    engine: "0edf323efd1d98336f3f0a68684b56f689b900d3"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    User: 'User',
    Producer: 'Producer',
    Parcel: 'Parcel',
    Planting: 'Planting',
    FieldEvidence: 'FieldEvidence',
    Diagnosis: 'Diagnosis',
    Recommendation: 'Recommendation',
    Application: 'Application',
    Alert: 'Alert'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.UserScalarFieldEnum = {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt'
};
exports.ProducerScalarFieldEnum = {
    id: 'id',
    name: 'name',
    phone: 'phone',
    email: 'email',
    createdAt: 'createdAt',
    userId: 'userId'
};
exports.ParcelScalarFieldEnum = {
    id: 'id',
    name: 'name',
    area: 'area',
    irrigationType: 'irrigationType',
    soilType: 'soilType',
    location: 'location',
    createdAt: 'createdAt',
    producerId: 'producerId'
};
exports.PlantingScalarFieldEnum = {
    id: 'id',
    crop: 'crop',
    variety: 'variety',
    plantingDate: 'plantingDate',
    phenologicalStage: 'phenologicalStage',
    createdAt: 'createdAt',
    parcelId: 'parcelId'
};
exports.FieldEvidenceScalarFieldEnum = {
    id: 'id',
    mediaType: 'mediaType',
    fileUrl: 'fileUrl',
    description: 'description',
    capturedAt: 'capturedAt',
    latitude: 'latitude',
    longitude: 'longitude',
    createdAt: 'createdAt',
    parcelId: 'parcelId',
    plantingId: 'plantingId'
};
exports.DiagnosisScalarFieldEnum = {
    id: 'id',
    problemDescription: 'problemDescription',
    possibleCauses: 'possibleCauses',
    differentialDiagnosis: 'differentialDiagnosis',
    missingInformation: 'missingInformation',
    confidence: 'confidence',
    requiresVisit: 'requiresVisit',
    requiresLabAnalysis: 'requiresLabAnalysis',
    status: 'status',
    createdAt: 'createdAt',
    parcelId: 'parcelId',
    plantingId: 'plantingId'
};
exports.RecommendationScalarFieldEnum = {
    id: 'id',
    objective: 'objective',
    product: 'product',
    technology: 'technology',
    dose: 'dose',
    timing: 'timing',
    applicationMethod: 'applicationMethod',
    waterVolume: 'waterVolume',
    weatherConditions: 'weatherConditions',
    precautions: 'precautions',
    expectedResult: 'expectedResult',
    evaluationDate: 'evaluationDate',
    confidence: 'confidence',
    type: 'type',
    status: 'status',
    createdAt: 'createdAt',
    parcelId: 'parcelId',
    plantingId: 'plantingId',
    diagnosisId: 'diagnosisId'
};
exports.ApplicationScalarFieldEnum = {
    id: 'id',
    applicationDate: 'applicationDate',
    product: 'product',
    dose: 'dose',
    lot: 'lot',
    volume: 'volume',
    method: 'method',
    weatherConditions: 'weatherConditions',
    notes: 'notes',
    completed: 'completed',
    latitude: 'latitude',
    longitude: 'longitude',
    createdAt: 'createdAt',
    parcelId: 'parcelId',
    plantingId: 'plantingId',
    recommendationId: 'recommendationId'
};
exports.AlertScalarFieldEnum = {
    id: 'id',
    type: 'type',
    title: 'title',
    description: 'description',
    severity: 'severity',
    action: 'action',
    status: 'status',
    createdAt: 'createdAt',
    resolvedAt: 'resolvedAt',
    parcelId: 'parcelId'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map