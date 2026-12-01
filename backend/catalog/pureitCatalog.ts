/**
 * Permanent Pureit catalog (master data).
 *
 * Source: "Pureit Inventory - Organized Stock List" (151 SKUs, MRP in rupees).
 * Quantities are intentionally NOT stored here — stock is only ever created
 * through ledger entries (Stock Inward, Issue, Usage, Return...).
 *
 * On every server start, any SKU in this list that is missing from the
 * database is inserted. Existing items are never overwritten or deleted, so
 * edits made from the admin panel (price, name, threshold...) persist.
 * New SKUs added later from the UI live alongside these permanently.
 *
 * Row format: [itemCode, itemName, fitsDevice, mrp]
 * A fitsDevice ending in "(verify)" was guessed from the code/product family.
 */
import type { IItem } from '../types/index.js';

type CatalogRow = [code: string, name: string, fits: string, mrp: number];
type Category = IItem['category'];

export type CatalogTemplateItem = Omit<IItem, '_id' | 'createdAt' | 'priceUpdatedAt' | 'isActive'>;

const GKK_ELECTRIC: CatalogRow[] = [
  ['GBRD204', 'Premium GKK1_RO+UV+MF', 'Pureit Premium RO+UV+MF (GKK 1)', 2699],
  ['GBRE105', 'RDRO GKK Membrane', 'Pureit RDRO models (GKK membrane) (verify)', 3849],
  ['GBRE204', 'Premium GKK2_RO+UV+MF', 'Pureit Premium RO+UV+MF (GKK 2)', 3849],
  ['GBRE904', 'Premium GKK2_CULT', 'Pureit Copper+ - CULT (GKK 2) (verify)', 3849],
  ['GBRH108', 'RDRO GKK Consumable PH', 'Pureit RDRO models (GKK consumable, PH) (verify)', 2699],
  ['GCRA105', 'Classic 1.5 RO+MF GKK', 'Pureit Classic 1.5 RO+MF', 2799],
  ['GCRX204', 'Classic X RO+MF+TDS GKK', 'Pureit Classic X RO+MF', 2899],
  ['GCUR104', 'Classic 1.5 RO+UV GKK', 'Pureit Classic 1.5 RO+UV', 2749],
  ['GCUR303', 'Adv Plus + Pro GKK', 'Pureit Advanced Plus / Pro (verify)', 2799],
  ['GCUV104', 'Classic UV GKK', 'Pureit Classic UV', 1049],
  ['GCUV303', 'Classic UV GKK', 'Pureit Classic UV', 1700],
  ['GCUV304', 'Classic UV GKK', 'Pureit Classic UV', 1699],
  ['GCUV402', 'GKK CUUV', 'Pureit Classic UV (CUUV) (verify)', 1799],
  ['GCUV503', 'GKK Cu Cartridge', 'Pureit Copper UV (Cu cartridge) (verify)', 1000],
  ['GCUX105', 'Classic X RO+UV+TDS GKK', 'Pureit Classic X RO+UV', 2899],
  ['GCUX201', 'Classic G2X RO+UV 6000L GKK', 'Pureit Classic G2X RO+UV (6000 L)', 2650],
  ['GEAS102', 'Premium GKK Anti Scalant', 'Pureit RO - Premium (Anti-Scalant GKK) (verify)', 4999],
  ['GKOZ103', 'RO + UV with Oxy Tube', 'Pureit Ultima RO+UV with OxyTube (verify)', 2300],
  ['GMWM101', 'GKK Marina &Wave RO UV', 'Pureit Marina & Wave RO+UV', 2900],
  ['GMWU201', 'GKK Marina &Wave RO UV', 'Pureit Marina & Wave RO+UV', 2900],
  ['GPRA501', 'Pureit Revito GKK 1', 'Pureit Revito (GKK 1)', 3000],
  ['GPRB501', 'Pureit Revito GKK 2', 'Pureit Revito (GKK 2)', 4300],
  ['GPRC501', 'NEW PUREIT REVITO GKK WITH ESF', 'Pureit Revito (with ESF)', 3000],
  ['GPRD501', 'NEW PUREIT REVITO GKK WITH ESF', 'Pureit Revito (with ESF)', 4300],
  ['GPVA102', 'Pureit Vital GKK', 'Pureit Vital', 4099],
  ['GSES101', 'MXECO CP ROUVMF BISGKK', 'Pureit MX Eco CP RO+UV+MF (verify)', 5000],
  ['GSRE901', 'Pureit copper+BIS GKK 2', 'Pureit Copper+ (GKK 2)', 3850],
  ['GTWV501', 'GKK-TITAN UV+ & WAVE UV', 'Pureit Titan UV+ & Wave UV', 1800],
  ['GVPG101', 'Pureit Vital Pro GKK', 'Pureit Vital Pro', 3100],
  ['RGKK104', 'RO+UV GKK', 'Pureit RO+UV models (verify)', 3849],
];

const GKK_NON_ELECTRIC: CatalogRow[] = [
  ['GB5S113', 'Pur.GKK - 3000 Ltr', 'Pureit Classic 23 L (3000 L kit)', 1130],
  ['GBAD208', 'GKK-Advanced - 3000 L', 'Pureit Advanced 23 L (3000 L kit)', 1155],
  ['GBDS112', 'Pureit Compact GKK-1250 L', 'Pureit Compact / Classic 14 L (1250 L kit)', 580],
];

const SMALL_PARTS: CatalogRow[] = [
  ['ASRC103', 'Ad Assort.rubber', 'Pureit Advanced (verify)', 100],
  ['BP5W103', 'PUREIT-BELLOW PUMP', 'Pureit M05 (verify)', 50],
  ['MFAW104', 'PUREIT AF MFM', 'Pureit Advanced (verify)', 200],
  ['MFAW191', 'Pureit AF Mfm', 'Pureit Advanced (verify)', 75],
  ['MFDW103', 'Pureit Compact Micro Fibre Mesh', 'Pureit Compact', 130],
  ['PC5B102', 'PureitM05PoliCapAblyBlue', 'Pureit M05', 450],
  ['PRMW104', 'Marvella-PRV', 'Pureit Marvella', 535],
  ['ROAA102', 'RO+UVtap tube', 'Pureit RO+UV models (verify)', 175],
  ['ROUD101', 'RO+UV barrel', 'Pureit RO+UV models (verify)', 725],
  ['ROUL101', 'RO+UVDispense SV + bracket', 'Pureit RO+UV models (verify)', 450],
  ['SCEA101', 'Classic X Comp ESF Assmb', 'Pureit Classic X', 1800],
  ['SCEA201', 'Comp ESF Assem _ BOOST', 'Pureit BOOST models (Casa X BOOST) (verify)', 1500],
  ['SCHA101', 'classic dwell chember white', 'Pureit Classic', 750],
  ['SCMF101', 'Classic MFM-5 in 1', 'Pureit Classic', 130],
  ['SCOT101', 'Manual Dispenser Sub Assmebly - CULT', 'Pureit Copper+ - CULT (verify)', 950],
  ['SCSC101', 'PureitClassicX STEMCover', 'Pureit Classic X', 300],
  ['SESF101', 'ExtSediment Filter Assmb', 'Pureit RO models with ESF (verify)', 1800],
  ['SGSF101', 'Ex GSF Assy 10 inch Mrn', 'Pureit Marina & Wave', 980],
  ['SISF501', 'ISF-SA SF+C+PP Slv T&WUV', 'Pureit Titan UV+ & Wave UV', 900],
  ['SISV501', 'ISV Sub Assly - TUV+ WUV', 'Pureit Titan UV+ & Wave UV', 610],
  ['SKBV101', 'Kemflo BV 3-8 + Diverter', 'Pureit UV models (ball valve + diverter) (verify)', 700],
  ['SKVH101', 'KVB Housing Assembly', 'Not specified (verify)', 1000],
  ['SMIF701', 'ISF(SF+AC+ Sleeve+AS)Sb Assy Mrn &Wv', 'Pureit Marina & Wave', 890],
  ['SNNP101', 'Nitro New Tap Plate', 'Pureit Nitro series (verify)', 370],
  ['SPHA501', 'FR 150ml/min at 60psi', 'Pureit RO models (verify)', 330],
  ['SPJA501', 'Tap Subassembly- OPP5', 'OPP5 model (verify)', 360],
  ['SPRS102', 'PRV Storm tech3-8inch', 'Pureit RO models (verify)', 610],
  ['SPVD101', 'TAP ASSEMBLY-OPP3- BLACK', 'OPP3 model (verify)', 580],
  ['SPVQ101', 'Mg Flt-ERLNG-FS1A52-OOP3', 'OPP3 model (verify)', 600],
  ['SRCS101', 'Pureit RO Classic X STEM', 'Pureit Classic X', 400],
  ['SRMF102', 'RO-Membrance Filter 150', 'Pureit RO models (verify)', 1900],
  ['SROH701', 'RO HSG+ROM Spin Wld Asy Mrn&Wv', 'Pureit Marina & Wave', 1460],
  ['SRSV101', 'RO-Solenoid Valve Gadson', 'Pureit RO models (verify)', 450],
  ['SRSV201', 'RO-Solenoid Valve Gadson', 'Pureit RO models (verify)', 210],
  ['STAB701', 'Pureit Tap Assembly - Black', 'Not specified (verify)', 170],
  ['SXGS101', 'Small Gradient Sediment Filter/ Element', 'Pureit RO models (verify)', 250],
  ['SXGS201', 'Boost GSF190 mm', 'Pureit BOOST models (Casa X BOOST) (verify)', 350],
  ['SXPB101', '100 MM Pre Carbon Block', 'Pureit RO models (verify)', 320],
  ['SXPC101', 'Post Carbon Filter/Element', 'Pureit RO models (verify)', 400],
  ['SXPC201', 'Int Post Carbon with TDS', 'Pureit RO models (verify)', 450],
  ['SXPC301', 'Int Post Carbon with MF', 'Pureit RO models (verify)', 520],
  ['TPSG102', 'PUR MAR TAP 70G', 'Pureit Marvella', 55],
  ['TPSG103', 'PUR MAR TAP 70G', 'Pureit Marvella', 75],
  ['USWC101', 'Spin Welded CU Carbon Container Assy-CUUV', 'Pureit Classic UV (CUUV) (verify)', 470],
  ['USWD101', 'Spin Welded Device Carbon Container Assy -CUUV', 'Pureit Classic UV (CUUV) (verify)', 490],
  ['UVBA101', 'UV_Barrel Assy- Small', 'Pureit UV models (verify)', 2000],
  ['UVBA301', 'UVBASAsemReflector 11W', 'Pureit UV models (11 W) (verify)', 1300],
  ['UVFC301', 'Flush Cap _CUUV', 'Pureit Classic UV (CUUV) (verify)', 60],
  ['UVQS201', 'Quartz Sleeve: OD 32 mm X length 223 mm', 'Pureit UV models (OD32 barrel) (verify)', 200],
  ['UVSV102', 'UV Solenoid Valve', 'Pureit UV models (verify)', 425],
  ['UVSV201', 'ISVSub AsemMUVR6K', 'Pureit Marvella UV 6000L Refresh', 700],
  ['UVSV301', 'Direct Acting Solenoid Valve-DASV-CUUC_Inline', 'Pureit Classic UV (CUUV) (verify)', 430],
  ['WRDR202', 'RDRO_Grad Sed filter', 'Pureit RDRO models (verify)', 250],
  ['WRDS802', 'RDRO_Spinwel carbonassy', 'Pureit RDRO models (verify)', 800],
  ['WRSF102', 'Mar.RO Inline sediment filter', 'Pureit Marvella RO', 400],
  ['WRSV103', 'RO-Solenoid Valve', 'Pureit RO models (verify)', 450],
];

const ELECTRIC_PARTS: CatalogRow[] = [
  ['COPE101', 'Cont Cktwith wire harness', 'Not specified (verify)', 4500],
  ['ROAG101', 'RO+UVdispense LED+connecor cable', 'Pureit RO+UV models (verify)', 210],
  ['ROUG101', 'RO+UVDispensing swtich assembly', 'Pureit RO+UV models (verify)', 950],
  ['ROUH102', 'RO+UVAdapter', 'Pureit RO+UV models (verify)', 1850],
  ['ROUT101', 'RO+UVdisplay PCB', 'Pureit RO+UV models (verify)', 2700],
  ['SAMR101', 'AdaptorWithmainCord(UR)', 'Pureit Ultima (UR) (verify)', 1990],
  ['SBAP301', 'Adaptor For Booster pump', 'Pureit RO models with booster pump (verify)', 700],
  ['SCCT501', 'CCWH-UV+UVLED+UFSC-TUV+', 'Pureit Titan UV+', 3130],
  ['SCDC101', 'Display Clad Copper Eco', 'Pureit Copper Eco', 1450],
  ['SCDP101', 'Classic G2 Display PCB', 'Pureit Classic G2', 350],
  ['SCOD102', 'Centrifugal Pumps with wire harness CULT', 'Pureit Copper+ - CULT (verify)', 1500],
  ['SCOI102', 'Display Clad Sub Assembly CULT', 'Pureit Copper+ - CULT (verify)', 240],
  ['SCOP201', 'AC Pump Drive PCB - CULT', 'Pureit Copper+ - CULT (verify)', 750],
  ['SECC101', 'NitroCC-HR 60', 'Pureit Nitro series (verify)', 3200],
  ['SMCE701', 'Control circuit RO+UV LED Mrn & Wv Pro', 'Pureit Marina & Wave (Pro)', 2820],
  ['SMCF701', 'Control circuit RO+MF Mrn & Wv prime', 'Pureit Marina & Wave (Prime)', 2690],
  ['SMDP101', 'Marvella Eco Display', 'Pureit Marvella Eco', 300],
  ['SMFT101', 'Magnetic Float', 'Not specified (verify)', 700],
  ['SMFT201', 'Magnetic Float Molex Connecctor', 'Not specified (verify)', 450],
  ['SMFU101', 'Magnetic Float_Ultima', 'Pureit Ultima', 450],
  ['SNCC101', 'Nitro CC VIP', 'Pureit Nitro series (verify)', 3250],
  ['SNTO102', 'NITRO Control Circuit', 'Pureit Nitro series (verify)', 3250],
  ['SNTO301', 'PureitMarvellaMineral RO+UV+MF_ NitroCC', 'Pureit Marvella Mineral RO+UV+MF', 3250],
  ['SNTW101', 'NITRO 4W UV Lamp', 'Pureit Nitro series (verify)', 700],
  ['SODB101', 'RO Ozone water dispense button', 'Pureit RO Ozone model (verify)', 700],
  ['SPRA501', 'UV LED - 10mW', 'Pureit UV LED models (verify)', 990],
  ['SPTA501', 'CC with Harness -2UVLED', 'Pureit 2-UV-LED models (verify)', 2510],
  ['SPUA501', 'CC with Harness -1UVLED', 'Pureit 1-UV-LED models (verify)', 2460],
  ['SPVH101', 'CC with Wire Hrns - OPP3', 'OPP3 model (verify)', 2700],
  ['SPVN101', 'Dspl PCB pnl SbAssy-OPP3', 'OPP3 model (verify)', 550],
  ['SPZA501', 'DisplayPCB +Harness BR', 'Code BR model (verify)', 820],
  ['SQFA201', 'Adap DC jake with wire', 'Not specified (verify)', 200],
  ['SRAC201', 'RO Classic Adapter', 'Pureit Classic RO', 1300],
  ['SRAC301', 'Accordwall mount adapt', 'Pureit Accord (wall mount) (verify)', 990],
  ['SRUA101', 'Classic ROUVAdaptorBallastBox', 'Pureit Classic RO+UV', 2500],
  ['SUCC101', 'Control Circuit Ultima Eco', 'Pureit Ultima', 3500],
  ['SUCC301', 'Clas UV 6000L Control Circuit Assembly', 'Pureit Classic UV 6000L', 3500],
  ['SUCR101', 'Ultima CC RTC', 'Pureit Ultima', 5400],
  ['SUDP101', 'Classic UV Display Panel Assy', 'Pureit Classic UV 6000L', 710],
  ['SWRP701', 'RO Pump GF75GC48 Mrn&Wv', 'Pureit Marina & Wave', 2640],
  ['SXGP101', 'Grandforest 75 GPD Pump', 'Not specified (verify)', 2900],
  ['SXMC301', 'Casa X BOOST RO+MF CC', 'Pureit Casa X BOOST RO+MF', 3000],
  ['SXUC201', 'Classic X RO+UV CC SYB62', 'Pureit Classic X RO+UV', 3700],
  ['SXUC301', 'CasaX BOOST RO+UV CC', 'Pureit Casa X BOOST RO+UV', 3000],
  ['SXUC401', 'Classic Next RO+UV CC', 'Pureit Classic Nxt RO+UV', 1800],
  ['UDPB101', 'Display Panel Sub Assy-Black-CUUV', 'Pureit Classic UV (CUUV) (verify)', 230],
  ['UHPB101', 'LampHolder&Plug&PlockLrg OD32-ReflBarel', 'Pureit UV models (OD32 reflector barrel) (verify)', 140],
  ['UVAD104', 'UV Spare- Adapter', 'Pureit UV models (verify)', 1000],
  ['UVAD201', 'AD12VDCSAsmMUV6K', 'Pureit Marvella UV 6000L', 1250],
  ['UVCC103', 'UV-Control Circuit Assly', 'Pureit UV models (verify)', 2250],
  ['UVCC201', 'CC -Sub Asem- MUV6K', 'Pureit Marvella UV 6000L', 2500],
  ['WRBP102', 'RO-Booster Bump', 'Pureit RO models with booster pump (verify)', 1750],
  ['WRDS601', 'RDRO_Adapter', 'Pureit RDRO models (verify)', 1800],
  ['WRPC102', 'RO-PCB Assembly Box', 'Pureit RO models (verify)', 1400],
  ['WRRP103', 'RO-RO Pump', 'Pureit RO models (verify)', 2500],
];

const DEVICES: CatalogRow[] = [
  ['UPVB201', 'Vital Max WR3740P', 'Complete purifier unit', 25499],
  ['WCRA601', 'Classic Nxt G2 RO+MF', 'Complete purifier unit', 11999],
  ['WCUR505', 'Classic Nxt G2 RO+UV', 'Complete purifier unit', 14699],
  ['WCUV405', 'Pureit Classic UV 6000L Refresh', 'Complete purifier unit', 9250],
  ['WCUV503', 'Copper UV Plus', 'Complete purifier unit', 13999],
  ['WPUV505', 'Pureit Mar UV6000L Refresh', 'Complete purifier unit', 11050],
  ['WPWV104', 'Pureit Classic23-3000Ltv', 'Complete purifier unit', 3500],
];

const VERIFY_SUFFIX = /\s*\(verify\)\s*$/i;

function gkkCategory(name: string, fits: string): { category: Category; gkkType: string } {
  const text = `${name} ${fits}`.toUpperCase();
  if (/GKK\s*1\b|GKK1/.test(text)) return { category: 'GKK1', gkkType: 'GKK 1' };
  if (/GKK\s*2\b|GKK2/.test(text)) return { category: 'GKK2', gkkType: 'GKK 2' };
  return { category: 'One Kit', gkkType: 'One Kit' };
}

function partCategory(name: string): Category {
  const n = name.toUpperCase();
  if (/UV LAMP|UV LED/.test(n)) return 'UV Lamp';
  if (/SEDIMENT|SED FILTER|GSF|ESF|CARBON|MFM|MICRO FIBRE|MEMBRANCE|MEMBRANE|ISF/.test(n)) return 'SF';
  return 'Spare Part';
}

function build(
  rows: CatalogRow[],
  section: string,
  pick: (row: CatalogRow) => Pick<CatalogTemplateItem, 'category' | 'gkkType' | 'isKit' | 'unit' | 'lowStockThreshold'>,
): CatalogTemplateItem[] {
  return rows.map((row) => {
    const [itemCode, itemName, fits, mrp] = row;
    const needsVerify = VERIFY_SUFFIX.test(fits);
    const compatibleModels = fits.replace(VERIFY_SUFFIX, '');
    const meta = pick(row);
    return {
      itemCode,
      itemName,
      ...meta,
      reorderLevel: meta.lowStockThreshold,
      price: mrp,
      newPrice: mrp,
      oldPrice: 0,
      priceNotes: `Box MRP: ₹${mrp.toLocaleString('en-IN')}`,
      compatibleModels,
      brand: 'Pureit (A.O. Smith)',
      description: needsVerify
        ? `${section}. Fits-device guessed from item code / product family — please verify.`
        : section,
    };
  });
}

export const PUREIT_MASTER_CATALOG: CatalogTemplateItem[] = [
  ...build(GKK_ELECTRIC, 'GKK Kit (Electric)', ([, name, fits]) => ({
    ...gkkCategory(name, fits), isKit: true, unit: 'kit', lowStockThreshold: 3,
  })),
  ...build(GKK_NON_ELECTRIC, 'GKK Kit (Non-Electric)', ([, name, fits]) => ({
    ...gkkCategory(name, fits), isKit: true, unit: 'kit', lowStockThreshold: 3,
  })),
  ...build(SMALL_PARTS, 'Small Parts (Non-Electric)', ([, name]) => ({
    category: partCategory(name), gkkType: '', isKit: false, unit: 'pcs', lowStockThreshold: 2,
  })),
  ...build(ELECTRIC_PARTS, 'Electric Spare Parts', ([, name]) => ({
    category: partCategory(name), gkkType: '', isKit: false, unit: 'pcs', lowStockThreshold: 1,
  })),
  ...build(DEVICES, 'Pureit Devices', () => ({
    category: 'Other', gkkType: '', isKit: false, unit: 'unit', lowStockThreshold: 1,
  })),
];
