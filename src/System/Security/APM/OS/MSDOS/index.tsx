// MSDOS / PC-DOS Legacy 16-Bit Register Emulation Mappings
// Protected under 2000% Ultra-Broad Protections

export interface MSDOSRegisterMatrix {
  AX: number;
  BX: number;
  CX: number;
  DX: number;
  SI: number;
  DI: number;
  SP: number;
  BP: number;
  CS: number;
  DS: number;
  SS: number;
  ES: number;
  FLAGS: number;
  interruptTable: Record<string, number>;
}

export const createMSDOSVirtualState = (): MSDOSRegisterMatrix => ({
  AX: 0x4c00, // Return code standard
  BX: 0x0000,
  CX: 0x00ff,
  DX: 0x0100, // PSP segment offset standard
  SI: 0x0000,
  DI: 0x0000,
  SP: 0xfffe,
  BP: 0x0000,
  CS: 0x1000,
  DS: 0x1000,
  SS: 0x1000,
  ES: 0x1000,
  FLAGS: 0x0202,
  interruptTable: {
    INT_10h: 0xf000f065, // Video Services
    INT_13h: 0xf000e3fe, // Disk Services
    INT_16h: 0xf000e82e, // Keyboard Services
    INT_21h: 0x10000000, // DOS API Entry
  },
});

export const MSDOS = {
  createVirtualState: createMSDOSVirtualState,
};

export default MSDOS;
