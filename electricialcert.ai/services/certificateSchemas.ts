import { Type } from "@google/genai";

export const supplyCharacteristicsSchema = {
  type: Type.OBJECT,
  description: "Details about the electrical supply and earthing.",
  properties: {
    systemType: { type: Type.STRING, description: "The type of supply system (e.g., TN-C-S, TN-S, TT).", nullable: true },
    nominalVoltage: { type: Type.STRING, description: "The nominal voltage at the origin, U/Uo in Volts.", nullable: true },
    numberOfPhases: { type: Type.STRING, description: "e.g. '1', '3'", nullable: true },
    natureOfSupply: { type: Type.STRING, description: "e.g. 'AC', 'DC'", nullable: true },
    supplyProtectiveDevice: { type: Type.STRING, description: "Details of the supply protective device (e.g., BS (EN) 60947-2).", nullable: true },
    ratedCurrent: { type: Type.STRING, description: "The rated current of the supply protective device, in Amps.", nullable: true },
    earthingArrangement: { type: Type.STRING, description: "Description of the earthing arrangement (e.g., 'Distributor's facility').", nullable: true },
    ze: { type: Type.STRING, description: "External earth fault loop impedance, Ze, in Ohms.", nullable: true },
    ipfc: { type: Type.STRING, description: "Prospective fault current, Ipfc, in kA.", nullable: true },
  },
  // No required fields to allow for partial completion
};

export const observationsSchema = {
    type: Type.OBJECT,
    description: "Observations and recommendations found during inspection.",
    properties: {
        newObservations: {
            type: Type.ARRAY,
            description: "A list of new observations made by the electrician.",
            items: {
                type: Type.OBJECT,
                properties: {
                    code: {
                        type: Type.STRING,
                        description: "The classification code for the observation.",
                        enum: ['C1', 'C2', 'C3', 'FI']
                    },
                    description: {
                        type: Type.STRING,
                        description: "A detailed description of the observation."
                    },
                    bs7671ref: {
                        type: Type.STRING,
                        description: "The reference number from BS 7671 that this observation relates to.",
                        nullable: true
                    }
                },
                required: ['code', 'description']
            }
        }
    }
};

// A map to retrieve schemas by section ID
export const sectionSchemas: Record<string, any> = {
  'supplyCharacteristics': supplyCharacteristicsSchema,
  'observations': observationsSchema,
  // Add other schemas as they are created
};
