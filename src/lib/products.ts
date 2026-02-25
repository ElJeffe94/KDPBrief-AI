import { Product, Category } from './types'
import { supabase } from './supabase'

// Static fallback data for development/demo
export const DEMO_PRODUCTS: Product[] = [
  {
    id: '1',
    product_id: 'ACE-001',
    name: 'BPC-157',
    slug: 'bpc-157',
    category_id: '1',
    description: `BPC-157 (Body Protective Compound-157) is a pentadecapeptide consisting of 15 amino acids. It is a partial sequence of body protection compound (BPC) that is discovered in and isolated from human gastric juice.\n\nThis research compound is supplied as a lyophilised (freeze-dried) powder for reconstitution. Each vial contains accurately weighed peptide with purity verified by HPLC analysis.\n\nFor research purposes only. Not for human consumption.`,
    short_description: 'Pentadecapeptide. 15 amino acid sequence isolated from gastric juice.',
    purity: '99.1%',
    molecular_weight: '1419.53 g/mol',
    molecular_formula: 'C62H98N16O22',
    cas_number: '137525-51-0',
    sequence: 'GEPPPGKPADDAGLV',
    batch_number: 'ACE-001-B240115',
    coa_url: null,
    image_url: null,
    featured: true,
    active: true,
    created_at: new Date().toISOString(),
    variants: [
      { id: 'v1', product_id: '1', name: '5mg', sku: 'ACE-001-5MG', price: 3499, stock_quantity: 50, low_stock_threshold: 10, active: true },
      { id: 'v2', product_id: '1', name: '10mg', sku: 'ACE-001-10MG', price: 5999, stock_quantity: 30, low_stock_threshold: 5, active: true },
    ],
  },
  {
    id: '2',
    product_id: 'ACE-002',
    name: 'TB-500',
    slug: 'tb-500',
    category_id: '2',
    description: `TB-500 is a synthetic version of Thymosin Beta-4, a naturally occurring peptide present in virtually all human and animal cells. TB-500 is the portion of thymosin beta-4 responsible for most of its biological activity.\n\nThis research compound is supplied as a lyophilised (freeze-dried) powder. Purity verified by HPLC and mass spectrometry.\n\nFor research purposes only. Not for human consumption.`,
    short_description: 'Synthetic analogue of Thymosin Beta-4. 43 amino acid sequence.',
    purity: '98.7%',
    molecular_weight: '4963.44 g/mol',
    molecular_formula: 'C212H350N56O78S',
    cas_number: '107761-42-2',
    sequence: 'LKKTETQ (partial)',
    batch_number: 'ACE-002-B240201',
    coa_url: null,
    image_url: null,
    featured: true,
    active: true,
    created_at: new Date().toISOString(),
    variants: [
      { id: 'v3', product_id: '2', name: '5mg', sku: 'ACE-002-5MG', price: 4499, stock_quantity: 40, low_stock_threshold: 10, active: true },
      { id: 'v4', product_id: '2', name: '10mg', sku: 'ACE-002-10MG', price: 7999, stock_quantity: 20, low_stock_threshold: 5, active: true },
    ],
  },
  {
    id: '3',
    product_id: 'ACE-003',
    name: 'Sermorelin',
    slug: 'sermorelin',
    category_id: '3',
    description: `Sermorelin (GHRH 1-29) is a synthetic analogue of the endogenous peptide growth hormone releasing hormone (GHRH), consisting of the first 29 amino acids of endogenous GHRH.\n\nThis research compound is supplied as a lyophilised (freeze-dried) powder for reconstitution. Purity verified by HPLC analysis with certificate of analysis included.\n\nFor research purposes only. Not for human consumption.`,
    short_description: 'GHRH analogue. 29 amino acid synthetic peptide.',
    purity: '99.3%',
    molecular_weight: '3357.93 g/mol',
    molecular_formula: 'C149H246N44O42S',
    cas_number: '86168-78-7',
    sequence: 'YADAIFTNSYRKVLGQLSARKLLQDIMSRQQGESNQERGARARL',
    batch_number: 'ACE-003-B240110',
    coa_url: null,
    image_url: null,
    featured: true,
    active: true,
    created_at: new Date().toISOString(),
    variants: [
      { id: 'v5', product_id: '3', name: '2mg', sku: 'ACE-003-2MG', price: 2999, stock_quantity: 60, low_stock_threshold: 15, active: true },
      { id: 'v6', product_id: '3', name: '5mg', sku: 'ACE-003-5MG', price: 5499, stock_quantity: 35, low_stock_threshold: 8, active: true },
    ],
  },
  {
    id: '4',
    product_id: 'ACE-004',
    name: 'GHRP-6',
    slug: 'ghrp-6',
    category_id: '4',
    description: `GHRP-6 (Growth Hormone Releasing Peptide-6) is a hexapeptide with the amino acid sequence His-D-Trp-Ala-Trp-D-Phe-Lys-NH2. It is one of several synthetic met-enkephalin analogues.\n\nSupplied as a lyophilised powder with full analytical testing documentation. Certificate of analysis available for each batch.\n\nFor research purposes only. Not for human consumption.`,
    short_description: 'Hexapeptide growth hormone releasing compound. 6 amino acid sequence.',
    purity: '98.9%',
    molecular_weight: '873.04 g/mol',
    molecular_formula: 'C46H56N12O6',
    cas_number: '87616-84-0',
    sequence: 'His-D-Trp-Ala-Trp-D-Phe-Lys-NH2',
    batch_number: 'ACE-004-B240205',
    coa_url: null,
    image_url: null,
    featured: false,
    active: true,
    created_at: new Date().toISOString(),
    variants: [
      { id: 'v7', product_id: '4', name: '5mg', sku: 'ACE-004-5MG', price: 2499, stock_quantity: 80, low_stock_threshold: 20, active: true },
      { id: 'v8', product_id: '4', name: '10mg', sku: 'ACE-004-10MG', price: 3999, stock_quantity: 45, low_stock_threshold: 10, active: true },
    ],
  },
  {
    id: '5',
    product_id: 'ACE-005',
    name: 'GHRP-2',
    slug: 'ghrp-2',
    category_id: '4',
    description: `GHRP-2 is a synthetic hexapeptide which activates the ghrelin/GH secretagogue receptor. Unlike GHRP-6, GHRP-2 does not cause an increase in appetite in research models.\n\nSupplied as a lyophilised powder with full analytical testing documentation.\n\nFor research purposes only. Not for human consumption.`,
    short_description: 'Synthetic hexapeptide ghrelin/GH secretagogue receptor activator.',
    purity: '99.0%',
    molecular_weight: '817.94 g/mol',
    molecular_formula: 'C45H55N9O6',
    cas_number: '158861-67-7',
    sequence: 'D-Ala-D-2-Nal-Ala-Trp-D-Phe-Lys-NH2',
    batch_number: 'ACE-005-B240212',
    coa_url: null,
    image_url: null,
    featured: false,
    active: true,
    created_at: new Date().toISOString(),
    variants: [
      { id: 'v9', product_id: '5', name: '5mg', sku: 'ACE-005-5MG', price: 2499, stock_quantity: 70, low_stock_threshold: 15, active: true },
      { id: 'v10', product_id: '5', name: '10mg', sku: 'ACE-005-10MG', price: 3999, stock_quantity: 40, low_stock_threshold: 10, active: true },
    ],
  },
  {
    id: '6',
    product_id: 'ACE-006',
    name: 'CJC-1295 (No DAC)',
    slug: 'cjc-1295-no-dac',
    category_id: '3',
    description: `CJC-1295 Without DAC (Drug Affinity Complex) is a modified GHRH analogue. Without the DAC, this peptide has a much shorter half-life compared to its DAC version, more closely mimicking the pulsatile nature of endogenous GHRH.\n\nSupplied as a lyophilised powder with comprehensive analytical data.\n\nFor research purposes only. Not for human consumption.`,
    short_description: 'Modified GHRH analogue without drug affinity complex.',
    purity: '98.5%',
    molecular_weight: '3367.14 g/mol',
    molecular_formula: 'C152H252N42O42',
    cas_number: '863288-34-0',
    sequence: 'Modified 29 AA GHRH analogue',
    batch_number: 'ACE-006-B240208',
    coa_url: null,
    image_url: null,
    featured: false,
    active: true,
    created_at: new Date().toISOString(),
    variants: [
      { id: 'v11', product_id: '6', name: '2mg', sku: 'ACE-006-2MG', price: 3299, stock_quantity: 45, low_stock_threshold: 10, active: true },
      { id: 'v12', product_id: '6', name: '5mg', sku: 'ACE-006-5MG', price: 6499, stock_quantity: 25, low_stock_threshold: 5, active: true },
    ],
  },
]

export const DEMO_CATEGORIES: Category[] = [
  { id: '1', name: 'BPC Peptides', slug: 'bpc', description: 'Body Protective Compound peptides', created_at: new Date().toISOString() },
  { id: '2', name: 'TB Peptides', slug: 'tb-500', description: 'Thymosin Beta peptides', created_at: new Date().toISOString() },
  { id: '3', name: 'Sermorelin / GHRHs', slug: 'sermorelin', description: 'Growth Hormone Releasing Hormone analogues', created_at: new Date().toISOString() },
  { id: '4', name: 'GHRPs', slug: 'ghrps', description: 'Growth Hormone Releasing Peptides', created_at: new Date().toISOString() },
]

export async function getProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`*, variants(*), category:categories(*)`)
      .eq('active', true)
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) return DEMO_PRODUCTS
    return data
  } catch {
    return DEMO_PRODUCTS
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`*, variants(*), category:categories(*)`)
      .eq('slug', slug)
      .eq('active', true)
      .single()

    if (error || !data) {
      return DEMO_PRODUCTS.find(p => p.slug === slug) || null
    }
    return data
  } catch {
    return DEMO_PRODUCTS.find(p => p.slug === slug) || null
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`*, variants(*), category:categories(*)`)
      .eq('active', true)
      .eq('featured', true)
      .limit(3)

    if (error || !data || data.length === 0) return DEMO_PRODUCTS.filter(p => p.featured)
    return data
  } catch {
    return DEMO_PRODUCTS.filter(p => p.featured)
  }
}
